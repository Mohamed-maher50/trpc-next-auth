import { useSession } from "next-auth/react";
import { ReactNode } from "react";

const WithAuth = ({ children }: { children: ReactNode }) => {
  const { status } = useSession();
  if (status === "unauthenticated") return null;
  return children;
};

export default WithAuth;
