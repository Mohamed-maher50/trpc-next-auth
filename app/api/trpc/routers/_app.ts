import { z } from "zod";
import { baseProcedure, createTRPCRouter, protectProcedure } from "../init";
import { prisma } from "@/prisma";

export const bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  coverImage: z.string("Cover image must be a valid URL"),
  description: z.string().max(1000).optional(),
  rating: z.number().min(0).max(5),
});
export const filtration = z.object({
  sort: z.enum(["title", "author", "rating", "createAt"]).optional(),
  q: z.string().optional(),
});
export const pagination = z.object({
  limit: z.number().min(1).max(100).nullish(),
  cursor: z.string().nullish(), // <-- "cursor" needs to exist, but can be any type
  direction: z.enum(["forward", "backward"]), // optional, useful for bi-directional query
});
export const appRouter = createTRPCRouter({
  books: {
    create: protectProcedure.input(bookSchema).mutation(async ({ input }) => {
      const book = await prisma.book.create({
        data: input,
      });
      return book;
    }),
    update: baseProcedure
      .input(bookSchema.partial().extend({ id: z.string() }))
      .mutation(async ({ input }) => {
        const { id, ...inputs } = input;
        const updatedBook = await prisma.book.update({
          data: inputs,
          where: { id },
        });
        return updatedBook;
      }),
    get: baseProcedure
      .input(pagination.extend(filtration.shape))
      .query(async (opts) => {
        const { input } = opts;
        const limit = input.limit ?? 50;
        const { cursor } = input;
        const items = await prisma.book.findMany({
          take: limit + 1,
          where: {
            title: {
              contains: input.q,
              mode: "insensitive",
            },
          },
          cursor: cursor ? { id: cursor } : undefined,
          orderBy: [{ id: "asc" }],
        });
        let nextCursor: typeof cursor | undefined = undefined;
        if (items.length > limit) {
          const nextItem = items.pop();
          nextCursor = nextItem!.id;
        }
        return {
          items,
          nextCursor,
        };
      }),
    byId: baseProcedure.input(z.string()).query(async ({ input }) => {
      return await prisma.book.findUnique({ where: { id: input } });
    }),
    delete: protectProcedure.input(z.string()).mutation(async ({ input }) => {
      return await prisma.book.delete({ where: { id: input } });
    }),
  },
});
// export type definition of API
export type AppRouter = typeof appRouter;
