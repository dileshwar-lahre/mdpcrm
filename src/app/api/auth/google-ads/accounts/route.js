import { NextResponse } from "next/server";

export async function GET(req) {
  try {

    const token =
      req.headers.get("authorization");

    const res = await fetch(
      "https://googleads.googleapis.com/v17/customers:listAccessibleCustomers",
      {
        headers: {
          Authorization: token,
          "developer-token": process.env.GOOGLE_ADS_DEV_TOKEN,
        },
      }
    );

    const data = await res.json();

    return NextResponse.json(data);

  } catch (err) {

    return NextResponse.json({
      error: err.message,
    });

  }
}