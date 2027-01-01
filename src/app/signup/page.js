"use client";

import Logo from "../Logo";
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
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#6B2A5C,#3B1235_45%,#1E081B)] px-4 py-10 text-[#2A0C26]">
      <div className="grid w-full max-w-md overflow-hidden rounded-3xl border border-[#D9B77C] shadow-2xl md:max-w-4xl md:grid-cols-2">
        <div className="relative hidden md:block">
          <img src="/couple.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E081B] via-transparent to-transparent" />
          <p className="absolute bottom-8 left-8 right-8 font-serif text-3xl leading-snug text-[#FBF1F2]">
            Real people. Meaningful connections.
          </p>
        </div>
        <form onSubmit={signUp} className="flex flex-col gap-4 bg-[#FBF1F2] p-8 md:p-12">
        <Logo className="font-serif text-2xl" />
        <h1 className="font-serif text-3xl">Create your account</h1>
        <label className="flex flex-col gap-1">Email
          <input name="email" type="email" required className={field} />
        </label>
        <label className="flex flex-col gap-1">Password (8 characters or more)
          <input name="password" type="password" minLength={8} required className={field} />
        </label>
        <label className="flex flex-col gap-1">Date of birth
          <input name="dob" type="date" required className={field} />
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" required className="mt-1 h-5 w-5 shrink-0" />
          <span>I agree to the <a href="/terms" target="_blank" className="underline">terms of use</a> and have read the <a href="/privacy" target="_blank" className="underline">privacy notice</a>.</span>
        </label>
        <button disabled={busy} className="min-h-12 rounded-full bg-[#3B1235] font-semibold text-white">
          {busy ? "Creating..." : "Create account"}
        </button>
        {message && <p role="status">{message}</p>}
        <a href="/account" className="underline">I already have an account</a>
      </form>
      </div>
    </main>
  );
}