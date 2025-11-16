import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/prisma";
// optional
import CredentialsProvider from "next-auth/providers/credentials"; // optional

export const { auth, handlers, signIn } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        Password: {
          type: "Password",
          name: "Password",
        },
      },
      authorize: async (credentials) => {
        if (!credentials.email || !credentials.Password) return null;
        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email.toString(),
          },
        });
        if (!user) return null;
        return user;
      },
    }),
  ],
  theme: {
    colorScheme: "light",
    brandColor: "#f54900",
    buttonText: "#fff",
  },

  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.createdAt = user.createdAt;
      return token;
    },
    async session({ session, token }) {
      session.user.createdAt = token.createdAt as Date;
      return session;
    },
  },
  secret: process.env.AUTH_SECRET,
});
