"use client";

import Image from "next/image";
import { Star, Pen } from "lucide-react";
import { bookSchema } from "@/app/api/trpc/routers/_app";
import z from "zod";
import WithAuth from "./WithAuth";
import Link from "next/link";
import { Button } from "./ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { trpc } from "@/app/api/trpc/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
type s = z.infer<typeof bookSchema>;
interface BookCardProps {
  book: s & { id: string };
}

export function BookCard({ book }: BookCardProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const bookDeleteMutation = trpc.books.delete.useMutation();
  const onDeleteBook = async () => {
    await bookDeleteMutation.mutateAsync(book.id, {
      onSuccess: () => {
        router.refresh();
        setIsOpen(false);
      },
    });
  };
  return (
    <div className="group h-full rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg hover:border-accent transition-all duration-200 flex flex-col">
      {/* Cover Image Container */}
      <div className="relative h-48 sm:h-56 overflow-hidden bg-muted">
        <Image
          src={book.coverImage || "/placeholder.svg"}
          alt={book.title}
          width={380}
          height={224}
          className="object-cover  mx-auto group-hover:scale-105 transition-transform duration-300"
        />
        <WithAuth>
          <Link href={`/books/${book.id}/edit`}>
            <Button
              size={"icon"}
              className="absolute  cursor-pointer top-3 right-3 p-2 bg-primary rounded-full hover:bg-primary-foreground hover:text-primary transition-colors shadow-sm"
            >
              <Pen className={`w-5 h-5  transition-colors `} />
            </Button>
          </Link>
        </WithAuth>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col gap-3">
        <div>
          <h3 className="font-semibold text-foreground line-clamp-2 text-sm sm:text-base">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">{book.author}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(book.rating)
                    ? "fill-primary  text-accent"
                    : "text-border"
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-foreground">
            {book.rating}
          </span>
          <span className="text-xs text-muted-foreground">
            {/* ({book.reviews}) */}
          </span>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
          {book.description}
        </p>

        {/* Footer */}
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
          <AlertDialogTrigger asChild>
            <Button
              variant={"destructive"}
              className="w-full py-2 px-3 rounded-md   font-medium text-sm cursor-pointer  transition-colors"
            >
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogTitle>
              Hold on — delete &quot;{book.title}&quot;?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {`This will permanently remove "${book.title}" from your library and cannot be undone. Consider archiving it if you want to keep a record. Do you want to continue?`}
            </AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogCancel className="cursor-pointer">
                cancel
              </AlertDialogCancel>
              <Button
                onClick={onDeleteBook}
                className="cursor-pointer"
                variant={"destructive"}
              >
                Okay
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
