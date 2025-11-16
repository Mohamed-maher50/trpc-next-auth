"use client";

import Link from "next/link";
import { BookOpen, Book } from "lucide-react";
import { Button } from "./ui/button";
import { useSession } from "next-auth/react";
import { signIn, signOut } from "next-auth/react";
import WithAuth from "./WithAuth";
export function Navigation() {
  const { status } = useSession();

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground hidden sm:inline">
              BookHub
            </span>
          </Link>

          <div className=" flex cursor-pointer items-end gap-4">
            <WithAuth>
              <Link href="/books/new">
                <Button variant="ghost" className="cursor-pointer" size="sm">
                  <Book className="w-4 h-4" />
                  New Book
                </Button>
              </Link>
              <Button size="sm" onClick={() => signOut()}>
                SignOut
              </Button>
            </WithAuth>
            <Button
              hidden={status === "authenticated"}
              size="icon-sm"
              onClick={() => signIn()}
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
