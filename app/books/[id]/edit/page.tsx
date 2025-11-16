import { trpc } from "@/app/api/trpc/server";
import { CreateBookForm } from "@/components/create-book-form";
import { notFound } from "next/navigation";
import React from "react";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const book = await trpc.books.byId(id);
  if (!book) notFound();
  return (
    <div>
      <CreateBookForm defaultValues={book} mode="edit" bookId={id} />
    </div>
  );
};

export default page;
