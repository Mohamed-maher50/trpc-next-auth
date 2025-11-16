import Link from "next/link";
import React from "react";
import { HydrateClient } from "../api/trpc/server";
import { ClientGreeting } from "../client-greeting";

const page = () => {
  return (
    <div>
      <Link href={"/"}>Home</Link>
      <div>
        <Link href={"/contact"}>Contact</Link>
      </div>

      <ClientGreeting />
    </div>
  );
};

export default page;
