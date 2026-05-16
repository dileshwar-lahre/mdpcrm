import { NextResponse } from "next/server";

export async function GET(req) {
  const code = req.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "No code" });
  }

  const tokenRes = await fetch(
    `https://graph.facebook.com/v19.0/oauth/access_token?` +
      `client_id=${process.env.FACEBOOK_APP_ID}` +
      `&client_secret=${process.env.FACEBOOK_APP_SECRET}` +
      `&redirect_uri=http://localhost:3000/api/auth/facebook/callback` +
      `&code=${code}`
  );

  const tokenData = await tokenRes.json();

  console.log("TOKEN:", tokenData);

  const userRes = await fetch(
    `https://graph.facebook.com/me?fields=id,name&access_token=${tokenData.access_token}`
  );

  const user = await userRes.json();

  console.log("USER:", user);

  return NextResponse.redirect("http://localhost:3000/dashboard");
}