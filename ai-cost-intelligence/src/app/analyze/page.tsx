"use client";

import React, { useState, useEffect, useMemo, ChangeEvent } from "react";
import modelsData from "@/lib/models.registry.json";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
    Play,
    Settings2,
    FileJson,
    Image as ImageIcon,
    Music,
    Video,
    FileText,
    Upload,
    Bot,
    Box,
    BrainCircuit,
} from "lucide-react";

// --- Types based on models.registry.json ---
interface ParameterConfig {
    supported: boolean;
    default?: number | null;
    min?: number;
    max?: number;
    source?: string;
}

interface ModelParameters {
    temperature?: ParameterConfig;
    top_p?: ParameterConfig;
    top_k?: ParameterConfig;
    max_tokens?: ParameterConfig;
    stop_sequences?: ParameterConfig;
    structured_output?: { supported: boolean };
}

interface Modalities {
    text: boolean;
    image: boolean;
    audio: boolean;
    video: boolean;
}

interface ModelRegistryEntry {
    id: string;
    name: string;
    provider: string;
    api_style: string;
    type: string;
    context_window: number;
    parameters: ModelParameters;
    modalities: Modalities;
}

const models = modelsData as ModelRegistryEntry[];

export default function AnalyzePage() {
    const [selectedModelId, setSelectedModelId] = useState<string>("");
    const [systemPrompt, setSystemPrompt] = useState("");
    const [userPrompt, setUserPrompt] = useState("");

    // Dynamic parameters state
    const [paramTemperature, setParamTemperature] = useState<number | "">("");
    const [paramTopP, setParamTopP] = useState<number | "">("");
    const [paramTopK, setParamTopK] = useState<number | "">("");
    const [paramMaxTokens, setParamMaxTokens] = useState<number | "">("");
    const [paramStopSequences, setParamStopSequences] = useState<string>("");

    const [structuredOutputEnabled, setStructuredOutputEnabled] = useState(false);
    const [jsonSchema, setJsonSchema] = useState("{\n  \"type\": \"object\",\n  \"properties\": {},\n  \"required\": []\n}");

    // Modality files state (just names for simulation)
    const [imageFile, setImageFile] = useState<string | null>(null);
    const [audioFile, setAudioFile] = useState<string | null>(null);
    const [videoFile, setVideoFile] = useState<string | null>(null);

    const selectedModel = useMemo(() => {
        return models.find((m) => m.id === selectedModelId) || null;
    }, [selectedModelId]);

    // When model changes, reset dynamic fields based on defaults and supported flags
    useEffect(() => {
        if (selectedModel) {
            const p = selectedModel.parameters;
            setParamTemperature(p.temperature?.supported && p.temperature.default != null ? p.temperature.default : "");
            setParamTopP(p.top_p?.supported && p.top_p.default != null ? p.top_p.default : "");
            setParamTopK(p.top_k?.supported && p.top_k.default != null ? p.top_k.default : "");
            setParamMaxTokens(p.max_tokens?.supported && p.max_tokens.default != null ? p.max_tokens.default : "");
            setParamStopSequences("");
            setStructuredOutputEnabled(false);

            // Clear files
            setImageFile(null);
            setAudioFile(null);
            setVideoFile(null);
        }
    }, [selectedModel]);

    // Handlers for file inputs (simulation)
    const handleFileUpload = (
        e: ChangeEvent<HTMLInputElement>,
        setFile: React.Dispatch<React.SetStateAction<string | null>>
    ) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0].name);
        }
    };

    const handleSubmit = () => {
        if (!selectedModel) {
            alert("Please select a model.");
            return;
        }
        if (!userPrompt.trim()) {
            alert("User prompt is required.");
            return;
        }

        const payload: any = {
            model: selectedModel.id,
            system_prompt: systemPrompt || undefined,
            user_prompt: userPrompt,
            parameters: {},
            modalities: {},
        };

        // Construct parameters payload
        const p = selectedModel.parameters;
        if (p.temperature?.supported && paramTemperature !== "") payload.parameters.temperature = Number(paramTemperature);
        if (p.top_p?.supported && paramTopP !== "") payload.parameters.top_p = Number(paramTopP);
        if (p.top_k?.supported && paramTopK !== "") payload.parameters.top_k = Number(paramTopK);
        if (p.max_tokens?.supported && paramMaxTokens !== "") payload.parameters.max_tokens = Number(paramMaxTokens);
        if (p.stop_sequences?.supported && paramStopSequences) {
            payload.parameters.stop_sequences = paramStopSequences.split(",").map((s) => s.trim()).filter(Boolean);
        }
        if (p.structured_output?.supported && structuredOutputEnabled) {
            payload.parameters.structured_output = true;
            try {
                payload.parameters.json_schema = JSON.parse(jsonSchema);
            } catch (e) {
                console.warn("Invalid JSON schema provided.");
                payload.parameters.json_schema = jsonSchema; // fallback
            }
        }

        // Clean up empty parameters object
        if (Object.keys(payload.parameters).length === 0) {
            delete payload.parameters;
        }

        // Construct modalities payload
        const m = selectedModel.modalities;
        if (m.image && imageFile) payload.modalities.image = imageFile;
        if (m.audio && audioFile) payload.modalities.audio = audioFile;
        if (m.video && videoFile) payload.modalities.video = videoFile;

        // Clean up empty modalities object
        if (Object.keys(payload.modalities).length === 0) {
            delete payload.modalities;
        }

        console.log("=== Generate Payload ===");
        console.log(JSON.stringify(payload, null, 2));
        alert("Payload logged to console! Check DevTools.");
    };

    return (
        <div className="min-h-screen bg-background text-foreground py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row items-start lg:items-center justify-between gap-4">
                    <div>
                        <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight">
                            <Bot className="w-8 h-8 text-primary" />
                            Analyze Prompt
                        </h1>
                        <p className="text-muted-foreground mt-1 text-sm md:text-base">
                            Configure model parameters and simulate generation payload.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" onClick={() => {
                            setSelectedModelId("");
                            setSystemPrompt("");
                            setUserPrompt("");
                        }}>
                            Reset All
                        </Button>
                        <Button onClick={handleSubmit} className="gap-2 shrink-0">
                            <Play className="w-4 h-4" /> Run Analysis
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Main Content Pane */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Section 1: Model Selection */}
                        <Card className="border-border/50 shadow-sm overflow-hidden">
                            <CardHeader className="bg-muted/20 pb-4">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <BrainCircuit className="w-5 h-5" /> Model Selection
                                </CardTitle>
                                <CardDescription>Select a target model to dynamically adjust capabilities.</CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="model-select">Model Endpoint</Label>
                                        <Select value={selectedModelId} onValueChange={setSelectedModelId}>
                                            <SelectTrigger id="model-select" className="w-[300px] h-10 border-border/80">
                                                <SelectValue placeholder="Select a model..." />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {models.map((model) => (
                                                    <SelectItem key={model.id} value={model.id}>
                                                        {model.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {selectedModel && (
                                        <div className="flex flex-wrap items-center gap-4 text-sm mt-4 p-3 bg-muted/30 rounded-lg border border-border/40">
                                            <div className="flex items-center gap-2">
                                                <span className="text-muted-foreground">Provider</span>
                                                <Badge variant="secondary" className="font-medium bg-background text-foreground shadow-sm">
                                                    {selectedModel.provider}
                                                </Badge>
                                            </div>
                                            <div className="hidden sm:block h-4 w-px bg-border"></div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-muted-foreground">Type</span>
                                                <Badge variant="outline" className="font-medium border-border/80">
                                                    {selectedModel.type}
                                                </Badge>
                                            </div>
                                            <div className="hidden sm:block h-4 w-px bg-border"></div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-muted-foreground">Context Window</span>
                                                <span className="font-medium text-foreground">
                                                    {selectedModel.context_window.toLocaleString()} <span className="text-muted-foreground">tokens</span>
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Section 2: Prompt Inputs */}
                        <Card className="border-border/50 shadow-sm">
                            <CardHeader className="pb-4">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <FileText className="w-5 h-5" /> Prompt Configuration
                                </CardTitle>
                            </CardHeader>
                            <div className="px-6">
                                <Separator />
                            </div>
                            <CardContent className="space-y-6 pt-6">
                                <div className="space-y-2 relative">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="system-prompt" className="font-semibold text-muted-foreground">System Prompt</Label>
                                        <span className="text-xs text-muted-foreground">{systemPrompt.length} / 8000</span>
                                    </div>
                                    <Textarea
                                        id="system-prompt"
                                        placeholder="Enter system prompt (optional)..."
                                        value={systemPrompt}
                                        onChange={(e) => setSystemPrompt(e.target.value)}
                                        className="min-h-[120px] resize-y font-mono text-sm bg-muted/10 border-border/80 focus-visible:ring-1"
                                    />
                                </div>
                                <div className="space-y-2 relative">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="user-prompt" className="font-semibold">
                                            User Prompt <span className="text-destructive">*</span>
                                        </Label>
                                        <span className="text-xs text-muted-foreground">{userPrompt.length} / {selectedModel ? selectedModel.context_window.toLocaleString() : '32k'}</span>
                                    </div>
                                    <Textarea
                                        id="user-prompt"
                                        placeholder="Enter your prompt here..."
                                        value={userPrompt}
                                        onChange={(e) => setUserPrompt(e.target.value)}
                                        className="min-h-[200px] resize-y bg-muted/10 border-border/80 focus-visible:ring-1 text-base p-4"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Sidebar */}
                    <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-8">
                        {/* Section 3: Generation Parameters */}
                        <Card className={`border-border/50 shadow-sm transition-opacity duration-300 ${!selectedModel ? 'opacity-50 pointer-events-none grayscale-[0.2]' : ''}`}>
                            <CardHeader className="bg-muted/10 pb-4">
                                <CardTitle className="flex items-center gap-2 text-md">
                                    <Settings2 className="w-4 h-4" /> Generation Parameters
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-5">
                                {!selectedModel ? (
                                    <div className="text-sm text-muted-foreground py-8 text-center bg-muted/20 border border-dashed border-border/50 rounded-md">
                                        Select a model to view supported parameters.
                                    </div>
                                ) : (
                                    <>
                                        {/* Temperature */}
                                        {selectedModel.parameters.temperature?.supported && (
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <Label htmlFor="temperature" className="text-xs font-semibold text-muted-foreground">Temperature</Label>
                                                    {selectedModel.parameters.temperature.default != null && (
                                                        <span className="text-[10px] text-muted-foreground px-1.5 py-0.5 rounded-sm bg-muted">
                                                            Default: {selectedModel.parameters.temperature.default}
                                                        </span>
                                                    )}
                                                </div>
                                                <Input
                                                    id="temperature"
                                                    type="number"
                                                    step="0.1"
                                                    min={selectedModel.parameters.temperature.min}
                                                    max={selectedModel.parameters.temperature.max}
                                                    value={paramTemperature}
                                                    onChange={(e) => setParamTemperature(e.target.value ? Number(e.target.value) : "")}
                                                    className="h-8"
                                                />
                                            </div>
                                        )}

                                        <div className="grid grid-cols-2 gap-4">
                                            {/* Top P */}
                                            {selectedModel.parameters.top_p?.supported && (
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <Label htmlFor="top-p" className="text-xs font-semibold text-muted-foreground">Top P</Label>
                                                    </div>
                                                    <Input
                                                        id="top-p"
                                                        type="number"
                                                        step="0.01"
                                                        min={selectedModel.parameters.top_p.min}
                                                        max={selectedModel.parameters.top_p.max}
                                                        value={paramTopP}
                                                        onChange={(e) => setParamTopP(e.target.value ? Number(e.target.value) : "")}
                                                        className="h-8"
                                                    />
                                                </div>
                                            )}

                                            {/* Top K */}
                                            {selectedModel.parameters.top_k?.supported && (
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <Label htmlFor="top-k" className="text-xs font-semibold text-muted-foreground">Top K</Label>
                                                    </div>
                                                    <Input
                                                        id="top-k"
                                                        type="number"
                                                        step="1"
                                                        min={selectedModel.parameters.top_k.min}
                                                        max={selectedModel.parameters.top_k.max}
                                                        value={paramTopK}
                                                        onChange={(e) => setParamTopK(e.target.value ? Number(e.target.value) : "")}
                                                        className="h-8"
                                                    />
                                                </div>
                                            )}
                                        </div>

                                        {/* Max Tokens */}
                                        {selectedModel.parameters.max_tokens?.supported && (
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <Label htmlFor="max-tokens" className="text-xs font-semibold text-muted-foreground">Max Tokens</Label>
                                                    {selectedModel.parameters.max_tokens.default != null && (
                                                        <span className="text-[10px] text-muted-foreground px-1.5 py-0.5 rounded-sm bg-muted">
                                                            Default: {selectedModel.parameters.max_tokens.default}
                                                        </span>
                                                    )}
                                                </div>
                                                <Input
                                                    id="max-tokens"
                                                    type="number"
                                                    step="1"
                                                    value={paramMaxTokens}
                                                    onChange={(e) => setParamMaxTokens(e.target.value ? Number(e.target.value) : "")}
                                                    className="h-8"
                                                />
                                            </div>
                                        )}

                                        {/* Stop Sequences */}
                                        {selectedModel.parameters.stop_sequences?.supported && (
                                            <div className="space-y-2">
                                                <Label htmlFor="stop-sequences" className="text-xs font-semibold text-muted-foreground">Stop Sequences</Label>
                                                <Input
                                                    id="stop-sequences"
                                                    placeholder="e.g. \\n, user:, STOP (comma separated)"
                                                    value={paramStopSequences}
                                                    onChange={(e) => setParamStopSequences(e.target.value)}
                                                    className="h-8"
                                                />
                                            </div>
                                        )}

                                        {/* Structured Output */}
                                        {selectedModel.parameters.structured_output?.supported && (
                                            <div className="pt-4 mt-4 border-t border-border/50 space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <Label htmlFor="structured-output" className="flex items-center gap-2 cursor-pointer font-medium">
                                                        <FileJson className="w-4 h-4 text-blue-500" /> Structured Output
                                                    </Label>
                                                    <Switch
                                                        id="structured-output"
                                                        checked={structuredOutputEnabled}
                                                        onCheckedChange={setStructuredOutputEnabled}
                                                    />
                                                </div>
                                                {structuredOutputEnabled && (
                                                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                                        <Label className="text-xs text-muted-foreground">JSON Schema</Label>
                                                        <Textarea
                                                            value={jsonSchema}
                                                            onChange={(e) => setJsonSchema(e.target.value)}
                                                            className="font-mono text-xs min-h-[140px] bg-[#1e1e1e] text-[#d4d4d4] border-black/20 focus-visible:ring-blue-500 rounded-md p-3"
                                                            spellCheck={false}
                                                        />
                                                        <p className="text-[10px] text-muted-foreground">Provide a valid JSON Schema object to constrain the model output.</p>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </>
                                )}
                            </CardContent>
                        </Card>

                        {/* Section 4: Modalities */}
                        {selectedModel && (selectedModel.modalities.image || selectedModel.modalities.audio || selectedModel.modalities.video) && (
                            <Card className="border-border/50 shadow-sm animate-in fade-in duration-300">
                                <CardHeader className="bg-muted/10 pb-4">
                                    <CardTitle className="flex items-center gap-2 text-md">
                                        <Box className="w-4 h-4" /> Input Modalities
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-6 space-y-4">
                                    {selectedModel.modalities.image && (
                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 text-sm font-medium">
                                                <ImageIcon className="w-4 h-4 text-pink-500" /> Image Upload
                                            </Label>
                                            <div className="flex items-center gap-3">
                                                <div className="relative flex-1">
                                                    <Input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => handleFileUpload(e, setImageFile)}
                                                        className="opacity-0 absolute inset-0 w-full h-full cursor-pointer z-10"
                                                    />
                                                    <div className="flex items-center justify-center gap-2 border border-dashed border-border/60 bg-muted/20 hover:bg-muted/40 transition-colors rounded-md h-9 px-3 text-sm text-muted-foreground overflow-hidden whitespace-nowrap text-ellipsis">
                                                        <Upload className="w-3.5 h-3.5" />
                                                        {imageFile ? <span className="text-foreground truncate">{imageFile}</span> : "Choose image..."}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {selectedModel.modalities.audio && (
                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 text-sm font-medium">
                                                <Music className="w-4 h-4 text-purple-500" /> Audio Upload
                                            </Label>
                                            <div className="flex items-center gap-3">
                                                <div className="relative flex-1">
                                                    <Input
                                                        type="file"
                                                        accept="audio/*"
                                                        onChange={(e) => handleFileUpload(e, setAudioFile)}
                                                        className="opacity-0 absolute inset-0 w-full h-full cursor-pointer z-10"
                                                    />
                                                    <div className="flex items-center justify-center gap-2 border border-dashed border-border/60 bg-muted/20 hover:bg-muted/40 transition-colors rounded-md h-9 px-3 text-sm text-muted-foreground overflow-hidden whitespace-nowrap text-ellipsis">
                                                        <Upload className="w-3.5 h-3.5" />
                                                        {audioFile ? <span className="text-foreground truncate">{audioFile}</span> : "Choose audio..."}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {selectedModel.modalities.video && (
                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 text-sm font-medium">
                                                <Video className="w-4 h-4 text-orange-500" /> Video Upload
                                            </Label>
                                            <div className="flex items-center gap-3">
                                                <div className="relative flex-1">
                                                    <Input
                                                        type="file"
                                                        accept="video/*"
                                                        onChange={(e) => handleFileUpload(e, setVideoFile)}
                                                        className="opacity-0 absolute inset-0 w-full h-full cursor-pointer z-10"
                                                    />
                                                    <div className="flex items-center justify-center gap-2 border border-dashed border-border/60 bg-muted/20 hover:bg-muted/40 transition-colors rounded-md h-9 px-3 text-sm text-muted-foreground overflow-hidden whitespace-nowrap text-ellipsis">
                                                        <Upload className="w-3.5 h-3.5" />
                                                        {videoFile ? <span className="text-foreground truncate">{videoFile}</span> : "Choose video..."}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}
