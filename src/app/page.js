import Logo from "./Logo";
import Image from "next/image";
import { Gloock, Figtree } from "next/font/google";
import Waitlist from "./Waitlist";

const gloock = Gloock({ weight: "400", subsets: ["latin"] });
const figtree = Figtree({ subsets: ["latin"] });

const steps = [
  ["1. Verify yourself", "Take a selfie and confirm your ID, so members know you are who you say you are."],
  ["2. Meet your daily picks", "See a handful of people chosen around your values and plans. No endless swiping."],
  ["3. Start a conversation", "When you both say yes, chat opens. Take it at your own pace."],
];

const safety = [
  ["Choose who sees you.", "Hide your profile whenever you like."],
  ["Block and report in one tap.", "From any profile or chat."],
  ["No ads.", "Your attention stays on the people."],
];

const wrap = "mx-auto max-w-[1100px] px-6";
const button = "inline-flex min-h-12 items-center rounded-full px-7 font-semibold";

export default function Home() {
  return (
    <main className={`${figtree.className} bg-[#FBF1F2] text-[#2A0C26]`}>
      <div className="bg-[#3B1235] pb-20 text-[#FBF1F2]">
        <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-6`}>
          <Logo className={`${gloock.className} text-3xl`} />
          <nav className="flex gap-7">
            <a href="#how">How it works</a>
            <a href="#safety">Safety</a>
            <a href="/account">Log in</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </nav>
        </header>

        <div className={`${wrap} grid items-center gap-12 pt-8 md:grid-cols-2`}>
          <div className="flex flex-col items-start gap-7">
            <h1 className={`${gloock.className} text-5xl leading-tight md:text-6xl`}>
              Real people. Meaningful connections.
            </h1>
            <p className="text-xl leading-relaxed">
              A verified dating community for adults anywhere in the world. A few
              thoughtful introductions each day, and time to get to know them.
            </p>
            <a href="/signup" className={`${button} bg-[#E9A7B5] text-[#2A0C26]`}>
              Create your profile
            </a>
            <p className="text-sm">For ages 18 and over.</p>
          </div>
          <Image
            src="/couple.jpg"
            alt="A smiling couple facing each other on a city street"
            width={900}
            height={1125}
            priority
            className="mx-auto w-full max-w-[420px] rounded-t-full rounded-b-2xl border-2 border-[#D9B77C]"
          />
        </div>
      </div>

      <section id="how" className={`${wrap} py-20`}>
        <h2 className={`${gloock.className} mb-10 text-4xl`}>How Amora works</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map(([title, text]) => (
            <div key={title}>
              <h3 className={`${gloock.className} mb-3 text-2xl`}>{title}</h3>
              <p className="leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="safety" className="bg-[#F3DCE1] py-16">
        <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
          <h2 className={`${gloock.className} text-4xl`}>You stay in control</h2>
          <div className="flex flex-col gap-5">
            {safety.map(([title, text]) => (
              <p key={title}>
                <strong>{title}</strong> {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <footer id="join" className={`${wrap} flex flex-col items-center gap-6 py-20 text-center`}>
        <h2 className={`${gloock.className} text-4xl`}>Your next chapter can start here</h2>
        <Waitlist />
      </footer>
    </main>
  );
}