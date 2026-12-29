"use client";

import { useEffect, useState } from "react";
import { supabase } from "../supabase";

const field = "min-h-12 rounded-xl border border-[#8A6A83] bg-white px-4 py-2";
const button = "min-h-12 rounded-full bg-[#3B1235] font-semibold text-white";

export default function Account() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);
  const userId = user?.id ?? null;

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return;
    supabase.from("profiles").select("first_name, about").eq("id", userId).single()
      .then(({ data }) => setProfile(data));
  }, [userId]);

  async function logIn(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    const { error } = await supabase.auth.signInWithPassword(values);
    setMessage(error ? "Login failed. Check your details and confirm your email." : "");
  }

  async function save(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    const { error } = await supabase.from("profiles").update(values).eq("id", userId);
    setMessage(error ? "Could not save. Please try again." : "Profile saved.");
  }

  async function logOut() {
    await supabase.auth.signOut();
    setProfile(null);
    setMessage("");
  }

  async function deleteAccount() {
    const { error } = await supabase.rpc("delete_own_account");
    if (error) return setMessage("Could not delete your account. Please try again.");
    await supabase.auth.signOut({ scope: "local" });
    setProfile(null);
    setConfirming(false);
    setMessage("Your account has been deleted.");
  }

  return (
    <main className="min-h-screen bg-[#FBF1F2] text-[#2A0C26]">
      <div className="mx-auto flex max-w-sm flex-col gap-4 px-6 py-16">
        {!userId ? (
          <form onSubmit={logIn} className="flex flex-col gap-4">
            <h1 className="text-3xl font-semibold">Log in</h1>
            <input name="email" type="email" required aria-label="Email" placeholder="Email" className={field} />
            <input name="password" type="password" required aria-label="Password" placeholder="Password" className={field} />
            <button className={button}>Log in</button>
            <a href="/reset" className="underline">Forgot your password?</a>
            <a href="/signup" className="underline">Create an account</a>
          </form>
        ) : (
          profile && (
            <form onSubmit={save} className="flex flex-col gap-4">
              <h1 className="text-3xl font-semibold">Your profile</h1>
              <input name="first_name" maxLength={50} aria-label="First name" placeholder="First name"
                defaultValue={profile.first_name ?? ""} className={field} />
              <textarea name="about" maxLength={500} rows={4} aria-label="About me" placeholder="About me"
                defaultValue={profile.about ?? ""} className={field} />
              <button className={button}>Save</button>
              <button type="button" onClick={logOut} className="underline">Log out</button>
              {confirming ? (
                <div className="flex flex-col gap-3">
                  <p>This permanently deletes your account and profile.</p>
                  <button type="button" onClick={deleteAccount} className={button}>Yes, delete my account</button>
                  <button type="button" onClick={() => setConfirming(false)} className="underline">Cancel</button>
                </div>
              ) : (
                <button type="button" onClick={() => setConfirming(true)} className="underline">Delete account</button>
              )}
            </form>
          )
        )}
        {message && <p role="status">{message}</p>}
      </div>
    </main>
  );
}