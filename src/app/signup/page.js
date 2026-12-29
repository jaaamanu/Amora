"use client";

import { useState } from "react";
import { supabase } from "../supabase";

const field = "min-h-12 rounded-xl border border-[#8A6A83] bg-white px-4";

function friendly(text) {
  if (text.includes("Database error")) return "You must be 18 or older to join Amora.";
  if (text.includes("rate limit")) return "Too many attempts. Please try again in an hour.";
  if (text.includes("already registered")) return "This email already has an account. Please log in.";
  return "We couldn’t create your account. Please check your details and try again.";
}

export default function Signup() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function signUp(event) {
    event.preventDefault();
    const { email, password, dob } = Object.fromEntries(new FormData(event.target));
    setBusy(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { date_of_birth: dob },
        emailRedirectTo: `${window.location.origin}/account`,
      },
    });
    setBusy(false);
    setMessage(
      error
        ? friendly(error.message)
        : "Check your email to confirm your account."
    );
  }

  return (
    <main className="min-h-screen bg-[#FBF1F2] text-[#2A0C26]">
      <form onSubmit={signUp} className="mx-auto flex max-w-sm flex-col gap-4 px-6 py-16">
        <h1 className="text-3xl font-semibold">Create your account</h1>
        <label className="flex flex-col gap-1">Email
          <input name="email" type="email" required className={field} />
        </label>
        <label className="flex flex-col gap-1">Password (8 characters or more)
          <input name="password" type="password" minLength={8} required className={field} />
        </label>
        <label className="flex flex-col gap-1">Date of birth
          <input name="dob" type="date" required className={field} />
        </label>
        <button disabled={busy} className="min-h-12 rounded-full bg-[#3B1235] font-semibold text-white">
          {busy ? "Creating..." : "Create account"}
        </button>
        {message && <p role="status">{message}</p>}
        <a href="/account" className="underline">I already have an account</a>
      </form>
    </main>
  );
}