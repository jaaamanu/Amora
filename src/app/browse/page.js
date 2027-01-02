"use client";

import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import Logo from "../Logo";

async function loadPeople() {
  const { data, error } = await supabase.rpc("browse_profiles");
  if (error) throw error;
  return Promise.all(
    data.map(async (person) => {
      const { data: photo } = await supabase.storage.from("photos")
        .createSignedUrl(`${person.id}/photo.jpg`, 3600);
      return { ...person, photo: photo?.signedUrl };
    })
  );
}

const action = "min-h-11 w-full rounded-full bg-[#3B1235] px-4 font-semibold text-white disabled:opacity-60";

function Person({ person, onLike, onBlock }) {
  return (
    <article className="flex flex-col gap-3 rounded-t-full rounded-b-2xl border border-[#D9B77C] bg-white p-3 text-center">
      <div className="h-72 overflow-hidden rounded-t-full rounded-b-xl bg-[#F3DCE1]">
        {person.photo && <img src={person.photo} alt="" className="h-full w-full object-cover" />}
      </div>
      <h3 className="font-serif text-2xl">{person.first_name || "New member"}</h3>
      <p className="break-words">{person.about}</p>
      {person.matched ? (
        <a href={`/chat?with=${person.id}`} className={`${action} flex items-center justify-center`}>
          It’s a match · Message
        </a>
      ) : (
        <button type="button" disabled={person.liked} onClick={() => onLike(person)} className={action}>
          {person.liked ? "Interest sent" : "I’m interested"}
        </button>
      )}
      <details className="text-sm">
        <summary className="cursor-pointer py-2 underline">Block or report</summary>
        <div className="flex flex-col items-center gap-2">
          {[
            ["Block only", null],
            ["Report fake profile", "Fake profile"],
            ["Report scam or money request", "Scam or money request"],
            ["Report harassment", "Harassment"],
            ["Report: may be under 18", "May be under 18"],
          ].map(([label, reason]) => (
            <button key={label} type="button" onClick={() => onBlock(person, reason)} className="min-h-11 underline">
              {label}
            </button>
          ))}
        </div>
      </details>
    </article>
  );
}

export default function Browse() {
  const [people, setPeople] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    loadPeople()
      .then((list) => {
        setPeople(list);
        setMessage(list.length ? "" : "There is nothing to show yet.");
      })
      .catch(() => setMessage("Please log in to continue."));
  }, []);

  async function like(person) {
    const { data: matched, error } = await supabase.rpc("like_person", { target: person.id });
    if (error) return setMessage("That didn’t work. Please refresh and try again.");
    setPeople((list) => list.map((p) => (p.id === person.id ? { ...p, liked: true, matched } : p)));
    setMessage(matched ? `You matched with ${person.first_name || "a new member"}!` : "Interest sent.");
  }

  async function block(person, reason) {
    const { error } = await supabase.rpc("block_person", { target: person.id, reason });
    if (error) return setMessage("That didn’t work. Please refresh and try again.");
    setPeople((list) => list.filter((p) => p.id !== person.id));
    setMessage(reason ? "Report sent. You won’t see each other again." : "Blocked. You won’t see each other again.");
  }

  const matches = people.filter((p) => p.matched);
  const others = people.filter((p) => !p.matched);

  return (
    <main className="min-h-screen bg-[#FBF1F2] text-[#2A0C26]">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-10">
        <header className="flex items-center justify-between">
          <Logo className="font-serif text-2xl" />
          <a href="/account" className="underline">My profile</a>
        </header>
        {message && <p role="status">{message}</p>}
        {[["Your matches", matches], ["Discover", others]].map(([title, list]) =>
          list.length > 0 && (
            <section key={title} className="flex flex-col gap-5">
              <h2 className="font-serif text-3xl">{title}</h2>
              <div className="grid items-start gap-8 sm:grid-cols-2 md:grid-cols-3">
                {list.map((person) => (
                  <Person key={person.id} person={person} onLike={like} onBlock={block} />
                ))}
              </div>
            </section>
          )
        )}
      </div>
    </main>
  );
}