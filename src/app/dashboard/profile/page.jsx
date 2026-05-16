"use client";

import { useEffect, useState }
from "react";

export default function ProfilePage() {

  const [user, setUser] =
    useState(null);

  useEffect(() => {

    fetch("/api/user/profile")
      .then((res) => res.json())
      .then((data) => {

        setUser(data.user);

      });

  }, []);

  if (!user) {

    return (

      <div className="p-10 text-white">

        Loading...

      </div>

    );

  }

  return (

    <div className="p-10 text-white">

      <div
        className="
        max-w-md
        mx-auto
        bg-zinc-900
        rounded-2xl
        p-6
      "
      >

        <img
          src={user.picture}
          alt="profile"
          className="
          w-24
          h-24
          rounded-full
          mx-auto
        "
        />

        <h1
          className="
          text-2xl
          font-bold
          text-center
          mt-4
        "
        >
          {user.name}
        </h1>

        <p
          className="
          text-center
          text-zinc-400
        "
        >
          {user.email}
        </p>

        <div
          className="
          mt-6
          space-y-2
        "
        >

          <p>

            Provider:
            {" "}
            {user.provider}

          </p>

          <p>

            Verified:
            {" "}
            {user.isVerified
              ? "Yes"
              : "No"}

          </p>

        </div>

      </div>

    </div>

  );

}