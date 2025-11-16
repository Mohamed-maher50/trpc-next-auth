import { z } from "zod";

export const bookFormSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(255, "Title must be less than 255 characters"),
  author: z
    .string()
    .min(1, "Author is required")
    .min(2, "Author name must be at least 2 characters")
    .max(255, "Author name must be less than 255 characters"),
  coverImage: z.string("Must be a valid URL"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters"),
  rating: z
    .number()
    .min(0, "rating must be greater then 0")
    .max(5, "rating must be less then 5"),
});

export type BookFormData = z.infer<typeof bookFormSchema>;

export const loginSchema = z.object({
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
