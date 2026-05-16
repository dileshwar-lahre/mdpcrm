import { NextResponse } from "next/server";

import { connectDB }
from "../../../../../lib/mongodb";

import User
from "../../../../../models/User";

export async function GET(req) {

  try {

    await connectDB();

    // GET CODE
    const code =
      req.nextUrl.searchParams.get("code");

    if (!code) {

      return NextResponse.json({

        success: false,
        error: "No code found",

      });

    }

    // =========================
    // GET TOKEN
    // =========================

    const tokenResponse =
      await fetch(
        "https://oauth2.googleapis.com/token",
        {

          method: "POST",

          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },

          body:
            new URLSearchParams({

              code,

              client_id:
                process.env.GOOGLE_CLIENT_ID,

              client_secret:
                process.env.GOOGLE_CLIENT_SECRET,

              redirect_uri:
                "http://localhost:3000/api/auth/google-ads/callback",

              grant_type:
                "authorization_code",

            }),

        }
      );

    const tokenData =
      await tokenResponse.json();

    console.log(
      "GOOGLE ADS TOKEN 🚀",
      tokenData
    );

    // =========================
    // GET USER INFO
    // =========================

    const userResponse =
      await fetch(
        "https://www.googleapis.com/oauth2/v2/userinfo",
        {

          headers: {

            Authorization:
              `Bearer ${tokenData.access_token}`,

          },

        }
      );

    const userData =
      await userResponse.json();

    console.log(
      "GOOGLE ADS USER 🚀",
      userData
    );

    // =========================
    // FIND USER
    // =========================

    let user =
      await User.findOne({

        email:
          userData.email,

      });

    if (!user) {

      return NextResponse.redirect(
        "http://localhost:3000/login"
      );

    }

    // =========================
    // SAVE DATA
    // =========================

    user.googleAdsConnected =
      true;

    user.googleAdsName =
      userData.name;

    user.googleAdsEmail =
      userData.email;

    user.googleAdsPicture =
      userData.picture;

    user.googleAdsAccessToken =
      tokenData.access_token;

    user.googleAdsRefreshToken =
      tokenData.refresh_token || "";

    user.googleAdsTokenExpiry =
      new Date(
        Date.now() +
        tokenData.expires_in * 1000
      );

    await user.save();

    console.log(
      "GOOGLE ADS CONNECTED 🚀"
    );

    // =========================
    // REDIRECT WITH USER DATA
    // =========================

    return NextResponse.redirect(

      `http://localhost:3000/dashboard?googleAdsConnected=true&googleAdsName=${encodeURIComponent(
        userData.name
      )}`

    );

  }

  catch (error) {

    console.log(
      "GOOGLE ADS ERROR ❌",
      error
    );

    return NextResponse.json({

      success: false,

      error:
        error.message,

    });

  }

}