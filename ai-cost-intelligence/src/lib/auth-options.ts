import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

type DemoAuthResponse = {
  token?: string;
  accessToken?: string;
  id?: number | string;
  user?: {
    id?: number | string;
    name?: string;
    email?: string;
  };
};

const apiBaseUrl = process.env.AUTH_API_BASE_URL ?? "https://reqres.in/api";
const loginEndpoint = process.env.AUTH_LOGIN_ENDPOINT ?? "/login";
const registerEndpoint = process.env.AUTH_REGISTER_ENDPOINT ?? "/register";
const apiKey = process.env.AUTH_API_KEY ?? "reqres-free-v1";

async function authenticateWithApi({
  mode,
  name,
  email,
  password,
}: {
  mode: "login" | "register";
  name?: string;
  email: string;
  password: string;
}) {
  const endpoint = mode === "register" ? registerEndpoint : loginEndpoint;
  const response = await fetch(`${apiBaseUrl}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { "x-api-key": apiKey } : {}),
    },
    body: JSON.stringify({
      ...(name ? { name } : {}),
      email,
      password,
    }),
  });

  const payload = (await response.json()) as DemoAuthResponse & {
    error?: string;
    message?: string;
  };

  if (!response.ok) {
    throw new Error(payload.error || payload.message || "Invalid credentials");
  }

  const token = payload.token || payload.accessToken;
  if (!token) {
    throw new Error("Missing token in auth API response");
  }

  return {
    id: payload.user?.id ?? payload.id ?? email,
    name: payload.user?.name ?? name ?? email.split("@")[0] ?? "User",
    email: payload.user?.email ?? email,
    token,
  };
}

export const authOptions: NextAuthOptions = {
  secret: process.env.AUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        mode: { label: "Mode", type: "text" },
        name: { label: "Name", type: "text" },
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string" ? credentials.email : "";
        const password =
          typeof credentials?.password === "string"
            ? credentials.password
            : "";
        const name =
          typeof credentials?.name === "string" ? credentials.name : undefined;
        const mode =
          credentials?.mode === "register" ? "register" : ("login" as const);

        if (!email || !password) {
          return null;
        }

        try {
          const user = await authenticateWithApi({
            mode,
            name,
            email,
            password,
          });
          return user;
        } catch {
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        token.accessToken = (user as { token?: string }).token;
        token.name = user.name;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      session.user = session.user ?? {};
      session.user.id = token.userId as string | number | undefined;
      session.accessToken = token.accessToken as string | undefined;
      return session;
    },
  },
};
