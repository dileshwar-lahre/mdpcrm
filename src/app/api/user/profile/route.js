import { NextResponse } from "next/server";

import { connectDB } from "../../../../lib/mongodb";

import User from "../../../../models/User";

export async function GET(req) {

  try {

    await connectDB();

    // EMAIL QUERY SE LO
    const { searchParams } =
      new URL(req.url);

    const email =
      searchParams.get("email");

    if (!email) {

      return NextResponse.json({

        success: false,
        message: "Email required",

      });

    }

    // USER FIND
    const user =
      await User.findOne({
        email,
      });

    if (!user) {

      return NextResponse.json({

        success: false,
        message: "User not found",

      });

    }

    // SAFE RESPONSE
    return NextResponse.json({

      success: true,

      user: {

        name: user.name,
        email: user.email,
        picture: user.picture,

        provider: user.provider,

        googleAdsConnected:
          user.googleAdsConnected,

      },

    });

  }

  catch (error) {

    console.log(
      "PROFILE ERROR ❌",
      error
    );

    return NextResponse.json({

      success: false,
      error: error.message,

    });

  }

}