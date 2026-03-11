import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const firebase_token = searchParams.get("firebase_token");
  const uid = searchParams.get("uid");

  if (!firebase_token || !uid) {
    return NextResponse.redirect(new URL("/app", request.url));
  }

  const params = new URLSearchParams({ firebase_token, uid });
  return NextResponse.redirect(
    new URL(`/auth/set-session?${params.toString()}`, request.url)
  );
}
