"use client";

import { useEffect, type PropsWithChildren } from "react";

export default function ScrollRevealProvider({
  children,
}: PropsWithChildren) {
  useEffect(() => {
    document.documentElement.classList.add("has-scroll-reveal");

    return () => {
      document.documentElement.classList.remove("has-scroll-reveal");
    };
  }, []);

  return children;
}
