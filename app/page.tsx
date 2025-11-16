import { BookCard } from "@/components/BookCard";
import { trpc } from "./api/trpc/server";
import { SearchBar } from "@/components/search-bar";

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | undefined }>;
}) => {
  const { q } = await searchParams;
  const { items, nextCursor } = await trpc.books.get({
    limit: 10,
    cursor: null,
    q: q || "",
    direction: "backward",
  });

  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl   font-bold text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Discover Your Next Read
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Join a community of book lovers exploring reviews, ratings, and
              recommendations
            </p>
            <div className="mt-8 max-w-2xl mx-auto">
              <SearchBar value={""} placeholder="Search books or authors..." />
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground">
            Featured Books
          </h2>
          <p className="mt-2 text-muted-foreground">
            {items.length} book{items.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((book) => (
              <BookCard book={book} key={book.id} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No books found matching your search.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default page;
