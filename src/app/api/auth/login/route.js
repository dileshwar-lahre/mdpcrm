import { connectDB } from "@/lib/mongodb";

import User from "@/models/User";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

export async function POST(req) {

  try {

    console.log("LOGIN API HIT 🚀");

    await connectDB();

    const body = await req.json();

    const { email, password } = body;

    // CHECK FIELDS
    if (!email || !password) {

      return Response.json(
        {
          error:
            "Email and password required",
        },
        {
          status: 400,
        }
      );
    }

    // FIND USER
    const user = await User.findOne({
      email,
    });

    if (!user) {

      return Response.json(
        {
          error: "User not found",
        },
        {
          status: 400,
        }
      );
    }

    // CHECK PASSWORD
    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!validPassword) {

      return Response.json(
        {
          error: "Invalid password",
        },
        {
          status: 400,
        }
      );
    }

    // CREATE TOKEN
    const token = jwt.sign(
      {
        userId: user._id,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d",
      }
    );

    // RESPONSE
    return Response.json({

      message:
        "Login Successful 🚀",

      token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

      },

    });

  } catch (error) {

    console.log(error);

    return Response.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}