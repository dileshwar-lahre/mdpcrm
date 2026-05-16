import { NextResponse } from "next/server";

import { connectDB }
from "../../../../../lib/mongodb";

import User
from "../../../../../models/User";

export async function GET(req) {

  try {

    // CONNECT DB

    await connectDB();

    // GET GOOGLE CODE

    const code =
      req.nextUrl.searchParams.get(
        "code"
      );

    if (!code) {

      return NextResponse.json({

        success: false,

        message: "No code found",

      });

    }

    // GET TOKEN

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
                "http://localhost:3000/api/auth/google-business/callback",

              grant_type:
                "authorization_code",

            }),

        }
      );

    // TOKEN DATA

    const tokenData =
      await tokenResponse.json();

    console.log(
      "TOKEN DATA 🚀",
      tokenData
    );

    // GET USER INFO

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
      "USER DATA 🚀",
      userData
    );

    // GOOGLE BUSINESS FETCH

    const businessResponse =
      await fetch(
        "https://mybusinessaccountmanagement.googleapis.com/v1/accounts",
        {

          headers: {

            Authorization:
              `Bearer ${tokenData.access_token}`,

          },

        }
      );

    const businessData =
      await businessResponse.json();

    console.log(
      "BUSINESS DATA 🚀",
      businessData
    );

    // CHECK USER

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
            "google-auth",

          provider:
            "google-business",

        });

    }

    console.log(
      "GOOGLE BUSINESS CONNECTED 🚀"
    );

    // REDIRECT

    return NextResponse.redirect(
      "http://localhost:3000/dashboard"
    );

  }

  catch (error) {

    console.log(
      "GOOGLE BUSINESS ERROR ❌",
      error
    );

    return NextResponse.json({

      success: false,

      error:
        error.message,

    });

  }

}