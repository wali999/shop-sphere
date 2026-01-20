import { NextResponse } from "next/server";

export function middleware(request) {
    const isAuth = request.cookies.get("auth");

    if (!isAuth && request.nextUrl.pathname.startsWith("/add-item")) {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }
}
