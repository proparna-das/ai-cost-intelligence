"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { signOut, useSession } from "next-auth/react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTheme } from "@/context/ThemeContext";

export default function DashboardPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";
  const isReady = status !== "loading";
  const user = session?.user;
  const token = session?.accessToken;

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/auth/login");
    }
  }, [isAuthenticated, isReady, router]);

  if (!isReady) {
    return (
      <main className="min-h-[calc(100vh-72px)] bg-background text-foreground px-4 py-12">
        <div className="mx-auto max-w-4xl">Loading dashboard...</div>
      </main>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <main className="min-h-[calc(100vh-72px)] bg-background text-foreground px-4 py-12">
      <div className="mx-auto max-w-4xl space-y-6">
        <Card className={`${theme.cardBg} ${theme.borderMuted}`}>
          <CardHeader>
            <CardTitle className={`text-2xl ${theme.textPrimary}`}>
              Welcome back, {user?.name || "User"}
            </CardTitle>
            <p className={`text-sm ${theme.textSecondary}`}>
              You are authenticated through the demo API.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2 text-sm">
              <p>
                <span className="font-semibold">Email:</span> {user?.email}
              </p>
              <p className="break-all">
                <span className="font-semibold">Token:</span> {token}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline">
                <Link href="/">Go to home</Link>
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  signOut({ callbackUrl: "/auth/login" });
                }}
              >
                Logout
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
