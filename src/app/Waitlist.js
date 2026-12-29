"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  async function join(event) {
    event.preventDefault();
    setStatus("saving");
    const { error } = await supabase
      .from("waitlist")
      .insert({ email: email.trim().toLowerCase() });
    // 23505 means this email is already on the list
    setStatus(!error || error.code === "23505" ? "done" : "error");
  }

  if (status === "done") return <p role="status">Thank you. You’re on the list.</p>;

  return (
    <form onSubmit={join} className="flex w-full max-w-md flex-col gap-4">
      <input
        type="email"
        required
        aria-label="Email address"
        placeholder="Your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="min-h-12 rounded-full border border-[#8A6A83] bg-white px-5"
      />
      <label className="flex items-center gap-3 text-left text-sm">
        <input type="checkbox" required className="h-5 w-5 shrink-0" />
        I am 18 or older and agree to receive emails about Amora’s launch.
      </label>
      <a href="/privacy" className="text-sm underline">Read our privacy notice</a>
      <button
        type="submit"
        disabled={status === "saving"}
        className="min-h-12 rounded-full bg-[#3B1235] font-semibold text-[#FBF1F2]"
      >
        {status === "saving" ? "Saving..." : "Join the waiting list"}
      </button>
      {status === "error" && <p role="alert">Something went wrong. Please try again.</p>}
    </form>
  );
}