import { NextResponse } from "next/server";

export async function GET() {
  const redirectUri =
    "http://localhost:3000/api/auth/facebook/callback";

  const url =
    `https://www.facebook.com/v19.0/dialog/oauth` +
    `?client_id=${process.env.FACEBOOK_APP_ID}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&scope=public_profile` +
    `&response_type=code`;

  return NextResponse.redirect(url);
}