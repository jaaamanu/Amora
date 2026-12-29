"use client";

import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import ProfilePhoto from "../ProfilePhoto";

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
    const removed = await supabase.storage.from("photos").remove([`${userId}/photo.jpg`]);
    if (removed.error) return setMessage("Could not delete your photo. Please try again.");
    const { error } = await supabase.rpc("delete_own_account");
    if (error) return setMessage("Could not delete your account. Please try again.");
    await supabase.auth.signOut({ scope: "local" });
    setProfile(null);
    setConfirming(false);
    setMessage("Your account has been deleted.");
  }

  if (!userId) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#6B2A5C,#3B1235_45%,#1E081B)] px-4 py-10 text-[#2A0C26]">
        <div className="grid w-full max-w-md overflow-hidden rounded-3xl border border-[#D9B77C] shadow-2xl md:max-w-4xl md:grid-cols-2">
          <div className="relative hidden md:block">
            <img src="/couple.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E081B] via-transparent to-transparent" />
            <p className="absolute bottom-8 left-8 right-8 font-serif text-3xl leading-snug text-[#FBF1F2]">
              Your next chapter is waiting.
            </p>
          </div>
          <form onSubmit={logIn} className="flex flex-col justify-center gap-4 bg-[#FBF1F2] p-8 md:min-h-[560px] md:p-12">
            <a href="/" className="font-serif text-xl text-[#3B1235]">Amora</a>
            <h1 className="font-serif text-3xl">Welcome back</h1>
            <label className="flex flex-col gap-1">Email
              <input name="email" type="email" autoComplete="email" required className={field} />
            </label>
            <label className="flex flex-col gap-1">Password
              <input name="password" type="password" autoComplete="current-password" required className={field} />
            </label>
            <a href="/reset" className="self-end text-sm underline">Forgot your password?</a>
            <button className={button}>Log in</button>
            {message && <p role="status">{message}</p>}
            <p className="text-center">New to Amora? <a href="/signup" className="underline">Create an account</a></p>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#6B2A5C,#3B1235_45%,#1E081B)] px-4 py-10 text-[#2A0C26]">
      <div className="flex w-full max-w-md flex-col gap-4 rounded-3xl border border-[#D9B77C] bg-[#FBF1F2] p-8 shadow-2xl md:p-12">
        <a href="/" className="font-serif text-xl text-[#3B1235]">Amora</a>
        {profile && (
            <form onSubmit={save} className="flex flex-col gap-4">
              <h1 className="font-serif text-3xl">Your profile</h1>
              <ProfilePhoto userId={userId} />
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
        )}
        {message && <p role="status">{message}</p>}
      </div>
    </main>
  );
}