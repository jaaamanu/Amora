"use client";

import Logo from "../Logo";
import { useEffect, useState } from "react";
import { supabase } from "../supabase";

const field = "min-h-12 rounded-xl border border-[#8A6A83] bg-white px-4";
const button = "min-h-12 rounded-full bg-[#3B1235] font-semibold text-white";

export default function Reset() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setLoggedIn(Boolean(session));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function sendLink(event) {
    event.preventDefault();
    const { email } = Object.fromEntries(new FormData(event.target));
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset`,
    });
    setMessage(error ? "Could not send the email. Please try again later."
      : "If that email has an account, a reset link is on its way.");
  }

  async function changePassword(event) {
    event.preventDefault();
    const { password } = Object.fromEntries(new FormData(event.target));
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(error ? "Could not change your password. Try a different one." : "Password changed.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#6B2A5C,#3B1235_45%,#1E081B)] px-4 py-10 text-[#2A0C26]">
      <div className="flex w-full max-w-md flex-col gap-4 rounded-3xl border border-[#D9B77C] bg-[#FBF1F2] p-8 shadow-2xl md:p-12">
        <Logo className="font-serif text-2xl" />
        <h1 className="font-serif text-3xl">Reset your password</h1>
        {loggedIn ? (
          <form key="new" onSubmit={changePassword} className="flex flex-col gap-4">
            <input name="password" type="password" minLength={8} required aria-label="New password"
              placeholder="New password" className={field} />
            <button className={button}>Save new password</button>
          </form>
        ) : (
          <form key="link" onSubmit={sendLink} className="flex flex-col gap-4">
            <input name="email" type="email" required aria-label="Email" placeholder="Email" className={field} />
            <button className={button}>Send reset link</button>
          </form>
        )}
        {message && <p role="status">{message}</p>}
        <a href="/account" className="underline">Back to my account</a>
      </div>
    </main>
  );
}