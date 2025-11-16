import { auth } from "@/app/_lib/auth";
import { initTRPC, TRPCError } from "@trpc/server";
import { User } from "next-auth";
import { cache } from "react";

export const createTRPCContext = cache(
  async (): Promise<{ user: User | null }> => {
    const session = await auth();
    return {
      user: session?.user || null,
    };
  }
);
export type Context = Awaited<ReturnType<typeof createTRPCContext>>;
// Avoid exporting the entire t-object
// since it's not very descriptive.
// For instance, the use of a t variable
// is common in i18n libraries.
const t = initTRPC.context<Context>().create({});
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure;
// baseProcedure.use()
export const protectProcedure = baseProcedure.use(async (opts) => {
  const { ctx } = opts;
  if (!ctx) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });

  return opts.next({
    ctx,
  });
});
