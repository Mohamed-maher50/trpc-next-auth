import { NextResponse } from "next/server";
import { auth } from "./app/_lib/auth";
const authPages = ["/api/auth/signin", "/auth/signUp"];
const protectedRoutes = [
  "/books/new",
  /^\/books\/[^/]+\/edit$/, // dynamic example
];
export default auth(async (req) => {
  const newUrl = new URL("/", req.nextUrl.origin);
  const isProtected = protectedRoutes.some((route) =>
    route instanceof RegExp
      ? route.test(req.nextUrl.pathname)
      : route === req.nextUrl.pathname
  );
  if (authPages.includes(req.nextUrl.pathname) && req.auth)
    return Response.redirect(newUrl);
  if (!req.auth && isProtected) {
    const url = req.nextUrl.clone();
    url.pathname = authPages[0];
    return Response.redirect(url);
  }
  return NextResponse.next();
});
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
    "/books/:id/edit",
  ],
};
