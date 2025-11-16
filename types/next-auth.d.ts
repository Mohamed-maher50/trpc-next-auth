// types/next-auth.d.ts
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import NextAuth from "next-auth";
declare module "next-auth" {
  interface Session {
    user?: {
      id: string;
      email: string;
      name: string;
      createdAt: Date;
    };
  }

  interface User {
    id: string;
    email: string;
    name: string;
    createdAt: Date;
  }
}
declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT {
    id: string;
    email: string;
    name: string;
    createdAt: Date;
  }
}
