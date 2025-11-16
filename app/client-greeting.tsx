"use client";

import Link from "next/link";
import { trpc } from "./api/trpc/client";
// <-- hooks can only be used in client components
export function ClientGreeting() {
  const greeting = trpc.userList.useQuery("maher", {
    select(data) {
      return data.data;
    },
  });
  const { isLoading, isFetching } = greeting;
  if (greeting.isLoading) return <div>loading...</div>;
  if (!greeting.data) return <div>Loading...</div>;
  return (
    <div>
      {greeting.data.map((e) => {
        return <div key={e.id}>{e.name}</div>;
      })}
      <Link href={"/about"}>about</Link>
    </div>
  );
}
