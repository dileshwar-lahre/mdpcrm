import { NextResponse } from "next/server";

export async function GET() {

  const clientId =
    process.env.GOOGLE_CLIENT_ID;

  const redirectUri =
    "http://localhost:3000/api/auth/google-business/callback";

  const scope =
    "openid email profile https://www.googleapis.com/auth/business.manage";

  const googleAuthUrl =
    `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&access_type=offline&prompt=consent`;

  return NextResponse.redirect(
    googleAuthUrl
  );
}