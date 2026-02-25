"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { signIn, useSession } from "next-auth/react";

import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AuthMode = "login" | "register";

type AuthFormProps = {
  mode: AuthMode;
};

const DEMO_CREDENTIALS = {
  email: "eve.holt@reqres.in",
  password: "cityslicka",
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { theme } = useTheme();
  const { status } = useSession();

  const isLogin = mode === "login";
  const isAuthenticated = status === "authenticated";
  const isReady = status !== "loading";
  const [name, setName] = useState("");
  const [email, setEmail] = useState(DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const title = isLogin ? "Sign in" : "Create account";
  const switchLabel = isLogin
    ? "Need an account? Register"
    : "Already have an account? Login";
  const switchHref = isLogin ? "/auth/register" : "/auth/login";

  useEffect(() => {
    if (isReady && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isReady, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        mode,
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (!result || result.error) {
        throw new Error("Invalid credentials");
      }

      router.push("/dashboard");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Authentication failed.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-72px)] bg-background text-foreground px-4 py-16">
      <div className="mx-auto max-w-md">
        <Card className={`${theme.cardBg} ${theme.borderMuted}`}>
          <CardHeader>
            <CardTitle className={`text-2xl font-bold ${theme.textPrimary}`}>
              {title}
            </CardTitle>
            <p className={`text-sm ${theme.textSecondary}`}>
              Demo API powered auth flow with persistent session state.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    autoComplete="name"
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  required
                />
              </div>

              <div
                className={`rounded-lg border px-3 py-2 text-xs ${theme.borderMuted} ${theme.textMuted}`}
              >
                Demo credentials: {DEMO_CREDENTIALS.email} /{" "}
                {DEMO_CREDENTIALS.password}
              </div>

              {error && (
                <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Please wait
                  </span>
                ) : isLogin ? (
                  "Login"
                ) : (
                  "Register"
                )}
              </Button>
            </form>

            <div className="mt-4 text-center text-sm">
              <Link href={switchHref} className="underline underline-offset-4">
                {switchLabel}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
