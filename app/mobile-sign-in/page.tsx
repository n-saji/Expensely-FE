"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

function MobileSignInForm() {
  const params = useSearchParams();
  const started = useRef(false);
  const [error, setError] = useState("");
  const provider = params.get("provider");
  const state = params.get("state");

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (!provider || !["google", "github", "discord"].includes(provider) || !state || !/^[a-fA-F0-9]{32,128}$/.test(state)) {
      setError("This mobile sign-in link is invalid.");
      return;
    }
    void signIn(provider, { callbackUrl: `/auth-handler?mobileState=${encodeURIComponent(state)}` })
      .catch(() => setError("Unable to start provider sign-in."));
  }, [provider, state]);

  return <main style={{ padding: 32 }}>{error || "Opening provider sign-in…"}</main>;
}

export default function MobileSignIn() {
  return <Suspense fallback={<main style={{ padding: 32 }}>Opening provider sign-in…</main>}><MobileSignInForm /></Suspense>;
}
