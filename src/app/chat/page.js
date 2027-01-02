"use client";

import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import Logo from "../Logo";

export default function Chat() {
  const [other, setOther] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [notice, setNotice] = useState("");
  const [closed, setClosed] = useState(false);

  async function load(id) {
    const { data, error } = await supabase.rpc("get_messages", { other: id });
    setClosed(Boolean(error));
    setMessages(error ? [] : data);
  }

  // Checks for new messages every 4 seconds
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("with");
    if (!id) return setClosed(true);
    setOther(id);
    load(id);
    const timer = setInterval(() => load(id), 4000);
    return () => clearInterval(timer);
  }, []);

  async function send(event) {
    event.preventDefault();
    if (!text.trim()) return;
    const { error } = await supabase.rpc("send_message", { other, body: text });
    if (error) return setNotice("Message not sent. Please wait a moment and try again.");
    setText("");
    setNotice("");
    load(other);
  }

  async function block(reason) {
    const { error } = await supabase.rpc("block_person", { target: other, reason });
    if (error) return setNotice("That didn’t work. Please try again.");
    window.location.href = "/browse";
  }

  return (
    <main className="min-h-screen bg-[#FBF1F2] text-[#2A0C26]">
      <div className="mx-auto flex max-w-xl flex-col gap-5 px-5 py-8">
        <header className="flex items-center justify-between">
          <Logo className="font-serif text-2xl" />
          <a href="/browse" className="underline">Back to matches</a>
        </header>
        {closed ? (
          <p>This conversation isn’t available. Log in or return to your matches.</p>
        ) : (
          <>
            <p className="text-sm">Never send money or banking details to anyone you meet here.</p>
            <div aria-live="polite" className="flex min-h-64 flex-col gap-3">
              {messages.map((m) => (
                <p key={m.id} className={`max-w-[80%] break-words rounded-2xl px-4 py-3 ${m.mine ? "self-end bg-[#3B1235] text-white" : "self-start bg-white"}`}>
                  {m.body}
                </p>
              ))}
            </div>
            <form onSubmit={send} className="flex gap-2">
              <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000}
                aria-label="Message" placeholder="Write a message"
                className="min-h-12 min-w-0 flex-1 rounded-full border border-[#8A6A83] bg-white px-5" />
              <button className="min-h-12 rounded-full bg-[#3B1235] px-6 font-semibold text-white">Send</button>
            </form>
            <details className="text-sm">
              <summary className="cursor-pointer py-2 underline">Block or report</summary>
              <div className="flex flex-col items-start">
                {[["Block only", null], ["Report scam or money request", "Scam or money request"],
                  ["Report harassment", "Harassment"], ["Report fake profile", "Fake profile"],
                  ["Report: may be under 18", "May be under 18"]].map(([label, reason]) => (
                  <button key={label} type="button" onClick={() => block(reason)} className="min-h-11 underline">{label}</button>
                ))}
              </div>
            </details>
          </>
        )}
        {notice && <p role="alert">{notice}</p>}
      </div>
    </main>
  );
}