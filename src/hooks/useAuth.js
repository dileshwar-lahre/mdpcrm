"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

export default function useAuth() {

  const router = useRouter();

  useEffect(() => {

    const user =
      localStorage.getItem("user");

    // ONLY REDIRECT IF USER NOT EXISTS

    if (!user) {

      router.push("/login");

    }

  }, [router]);

}