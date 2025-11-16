"use client";

import { Search } from "lucide-react";
import { Input } from "./ui/input";
import debounce from "debounce";
import { ChangeEvent, useCallback, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";
interface SearchBarProps {
  value: string;
  //   onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ placeholder = "Search..." }: SearchBarProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    // eslint-disable-next-line react-hooks/use-memo
    debounce(async (query: string) => {
      const params = new URLSearchParams();
      params.set("q", query);
      router.push("?" + params.toString());
      setIsLoading(false);
    }, 500),
    []
  );
  const handleOnChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!isLoading) setIsLoading(true);
    debouncedSearch(e.target.value);
  };
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

      <span hidden={!isLoading}>
        <Spinner className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      </span>
      <Input
        type="text"
        placeholder={placeholder}
        onChange={handleOnChange}
        // onChange={(e) => onChange(e.target.value)}
        className="pl-10 pr-4 py-2 h-12 bg-background border-2 border-border hover:border-primary focus:border-primary transition-colors"
      />
    </div>
  );
}
