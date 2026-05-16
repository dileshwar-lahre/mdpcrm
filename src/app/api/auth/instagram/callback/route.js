import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");

    if (!code) {
      return NextResponse.json(
        {
          success: false,
          message: "Authorization code not found",
        },
        { status: 400 }
      );
    }

    const redirectUri = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/instagram/callback`;

    const tokenResponse = await fetch(
      `https://graph.facebook.com/v19.0/oauth/access_token?client_id=${process.env.INSTAGRAM_APP_ID}&client_secret=${process.env.INSTAGRAM_APP_SECRET}&redirect_uri=${encodeURIComponent(
        redirectUri
      )}&code=${code}`
    );

    const tokenData = await tokenResponse.json();

    if (!tokenData.access_token) {
      return NextResponse.json({
        success: false,
        step: "token_exchange_failed",
        error: tokenData,
      });
    }

    const accessToken = tokenData.access_token;

    const pagesResponse = await fetch(
      `https://graph.facebook.com/v19.0/me/accounts?access_token=${accessToken}`
    );

    const pagesData = await pagesResponse.json();

    if (!pagesData.data || pagesData.data.length === 0) {
      return NextResponse.json({
        success: false,
        message: "No Facebook page found",
        data: pagesData,
      });
    }

    const page = pagesData.data[0];

    const instaResponse = await fetch(
      `https://graph.facebook.com/v19.0/${page.id}?fields=instagram_business_account,name&access_token=${accessToken}`
    );

    const instaData = await instaResponse.json();

    if (!instaData.instagram_business_account) {
      return NextResponse.json({
        success: false,
        message: "Instagram Business account not linked",
        data: instaData,
      });
    }

    const instagramId = instaData.instagram_business_account.id;

    const profileResponse = await fetch(
      `https://graph.facebook.com/v19.0/${instagramId}?fields=id,username,name,profile_picture_url&access_token=${accessToken}`
    );

    const profileData = await profileResponse.json();

    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard?instagram=connected&user=${profileData.username}`
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Instagram callback error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}