import { NextResponse } from "next/server";

import { connectDB } from "../../../../../lib/mongodb";

import User from "../../../../../models/User";

export async function GET(req) {

  try {

    await connectDB();

    const code =
      req.nextUrl.searchParams.get("code");

    if (!code) {

      return NextResponse.redirect(
        "http://localhost:3000/login"
      );

    }

    // TOKEN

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
                "http://localhost:3000/api/auth/google/callback",

              grant_type:
                "authorization_code",

            }),

        }
      );

    const tokenData =
      await tokenResponse.json();

    // USER INFO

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

    // FIND USER

    let user =
      await User.findOne({

        email:
          userData.email,

      });

    // CREATE USER

    if (!user) {

      user =
        await User.create({

          name:
            userData.name,

          email:
            userData.email,

          password:
            "google-auth-user",

          provider:
            "google",

          googleId:
            userData.id,

          picture:
            userData.picture,

        });

    }

    console.log(
      "Google Login Success 🚀"
    );

    // PASS USER TO FRONTEND

    const redirectUrl =
      `http://localhost:3000/auth-success?name=${encodeURIComponent(user.name)}&email=${encodeURIComponent(user.email)}`;

    return NextResponse.redirect(
      redirectUrl
    );

  }

  catch (error) {

    console.log(error);

    return NextResponse.redirect(
      "http://localhost:3000/login"
    );

  }

}