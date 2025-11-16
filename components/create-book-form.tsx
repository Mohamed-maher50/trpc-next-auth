"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookFormSchema, type BookFormData } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertCircle, CheckCircle } from "lucide-react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { initialDefaultValues } from "@/constants/CreateBookForm";
import { trpc } from "@/app/api/trpc/client";
interface BaseProps {
  defaultValues?: Partial<BookFormData>;
}

interface EditProps extends BaseProps {
  mode: "edit";
  bookId: string; // REQUIRED فقط في edit
}

interface CreateProps extends BaseProps {
  mode: "create";
  bookId?: never; // لا يسمح بوجود bookId في create
}

export type CreateBookFormProps = EditProps | CreateProps;

export function CreateBookForm({
  defaultValues = initialDefaultValues,
  mode,
  bookId,
}: CreateBookFormProps) {
  const form = useForm<BookFormData>({
    resolver: zodResolver(bookFormSchema),
    defaultValues,
  });
  const mutation = trpc.books.create.useMutation();
  const updateMutation = trpc.books.update.useMutation();
  const onSubmit = async (data: BookFormData) => {
    try {
      await mutation.mutateAsync(data, {
        onSuccess: () => {
          form.reset();
        },
      });
    } catch (error) {}
  };
  const onUpdate = async (data: Partial<BookFormData>) => {
    if (mode === "create") return null;
    await updateMutation.mutateAsync(
      { ...data, id: bookId },
      {
        onSuccess(data) {
          form.reset(data);
        },
      }
    );
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Add New Book</CardTitle>
        <CardDescription>
          Fill in the details to create a new book entry
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(mode == "create" ? onSubmit : onUpdate)}
            className="space-y-6"
          >
            {/* Title Field */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Book Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., The Midnight Library"
                      {...field}
                      disabled={form.formState.isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Author Field */}
            <FormField
              control={form.control}
              name="author"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Author Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Matt Haig"
                      {...field}
                      disabled={form.formState.isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Cover URL Field */}
            <FormField
              control={form.control}
              name="coverImage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cover Image URL</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., https://example.com/book-cover.jpg"
                      {...field}
                      disabled={form.formState.isSubmitting}
                    />
                  </FormControl>
                  <FormDescription>
                    Supported formats: JPG, JPEG, PNG, GIF, WebP
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Genre Field */}

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Rating</FormLabel>
                  <FormControl>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(e) => field.onChange(+e)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="w-full">
                        {Array.from({ length: 5 }, (e, i) => i + 1).map((e) => {
                          return (
                            <SelectItem key={e} value={e.toString()}>
                              {e}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Description Field */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Write a brief description of the book..."
                      rows={5}
                      {...field}
                      disabled={form.formState.isSubmitting}
                      className="resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Status Messages */}
            {mutation.isSuccess && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700">
                <CheckCircle className="w-5 h-5" />
                <span>Book created successfully!</span>
              </div>
            )}

            {/* {form.formState.isSubmitSuccessful === "error" && (
              <div className="p-4 bg-destructive/10 border border-destructive rounded-lg flex items-center gap-2 text-destructive">
                <AlertCircle className="w-5 h-5" />
                <span>{errorMessage || "An error occurred"}</span>
              </div>
            )} */}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full"
              size="lg"
            >
              {form.formState.isSubmitting ? "Creating..." : "Create Book"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
