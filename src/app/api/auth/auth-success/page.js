"use client";

import { useEffect } from "react";

export default function AuthSuccess() {

  useEffect(() => {

    // GET URL PARAMS

    const params =
      new URLSearchParams(window.location.search);

    const name =
      params.get("name");

    const email =
      params.get("email");

    // SAVE USER

    if (name && email) {

      localStorage.setItem(
        "user",
        JSON.stringify({
          name,
          email,
        })
      );

      localStorage.setItem(
        "token",
        "google-auth-token"
      );

      // REDIRECT

      window.location.href =
        "/dashboard";

    }

    else {

      window.location.href =
        "/login";

    }

  }, []);

  return (

    <div className="h-screen bg-black text-white flex items-center justify-center text-xl">

      Logging you in...

    </div>

  );

}