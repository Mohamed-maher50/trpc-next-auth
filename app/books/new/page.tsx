import { CreateBookForm } from "@/components/create-book-form";
import React from "react";

const page = () => {
  return (
    <div className="py-10">
      <CreateBookForm mode="create" />
    </div>
  );
};

export default page;
