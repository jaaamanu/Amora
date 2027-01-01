// Run from the amora folder with: node add-terms.js
const fs = require("fs");

const terms = `// Fill these in before publishing
const registrationNumber = "2021/856257/07";
const physicalAddress = "online";
const email = "admin@amoravibe.com";

export const metadata = { title: "Terms of use | Amora" };

const sections = [
  ["About these terms", "These terms are an agreement between you and Major Tech Trading (Pty) Ltd, a South African company that operates Amora at amoravibe.com. By creating an account you agree to them. Our privacy notice explains how we use your information."],
  ["Early version", "Amora is being built. Features may change, pause or be unavailable. Joining is currently free. We will show you prices and terms before you are asked to pay for anything."],
  ["Who may join", "You must be at least 18, give true information, create only your own account and keep your password private. You may not join if we have removed you before or if the law forbids you from using a dating service."],
  ["How to behave", "Do not harass, threaten, deceive or discriminate against anyone. Do not pretend to be someone else, ask for money, advertise, sell sexual services, collect other people’s information, or try to break or overload the service."],
  ["Your photos and words", "Upload only content that is yours or that you have permission to use. No nudity, sexual content, violence, hate or pictures of children. You keep ownership, and you allow us to store and display your content only to provide Amora."],
  ["Your safety", "We do not currently verify members’ identities or run background checks. Never send money or banking details to someone you meet through Amora. Meet in public, tell someone you trust, and report anything that worries you."],
  ["Removing content and accounts", "We may remove content or suspend or close an account that breaks these terms or puts others at risk. You can ask us to review that decision. You can delete your account at any time on your account page."],
  ["Our responsibility", "We take reasonable care, but cannot promise that Amora will always work or that you will find a match. As far as the law allows, we are not responsible for what other members do. Nothing here limits rights you have under the Consumer Protection Act or other law, or our liability for gross negligence."],
  ["Changes and law", "We will post changes here and tell members about important ones. South African law applies."],
];

export default function Terms() {
  return (
    <main className="min-h-screen bg-[#FBF1F2] text-[#2A0C26]">
      <div className="mx-auto flex max-w-2xl flex-col gap-8 px-6 py-16 leading-relaxed">
        <a href="/" className="underline">Back to Amora</a>
        <h1 className="text-4xl font-semibold">Terms of use</h1>
        <p>Last updated: 1 January 2027</p>
        {sections.map(([title, text]) => (
          <section key={title}>
            <h2 className="mb-2 text-xl font-semibold">{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <section>
          <h2 className="mb-2 text-xl font-semibold">Contact and reports</h2>
          <p>Major Tech Trading (Pty) Ltd: <a href={"mailto:" + email} className="underline">{email}</a></p>
          {registrationNumber && <p>Registration number: {registrationNumber}</p>}
          {physicalAddress && <p>Address: {physicalAddress}</p>}
        </section>
      </div>
    </main>
  );
}
`;

fs.mkdirSync("src/app/terms", { recursive: true });
if (!fs.existsSync("src/app/terms/page.js")) fs.writeFileSync("src/app/terms/page.js", terms);
console.log("Terms page ready");

function patch(file, marker, find, replace) {
  const code = fs.readFileSync(file, "utf8");
  if (code.includes(marker)) return console.log("Already done: " + file);
  const updated = code.replace(find, replace);
  if (updated === code) return console.log("NOT CHANGED (tell Claude): " + file);
  fs.writeFileSync(file, updated);
  console.log("Updated: " + file);
}

patch("src/app/signup/page.js", 'href="/terms"', /([ \t]*)<button disabled=\{busy\}/, (_m, space) =>
  space + '<label className="flex items-start gap-3 text-sm">\n' +
  space + '  <input type="checkbox" required className="mt-1 h-5 w-5 shrink-0" />\n' +
  space + '  <span>I agree to the <a href="/terms" target="_blank" className="underline">terms of use</a> and have read the <a href="/privacy" target="_blank" className="underline">privacy notice</a>.</span>\n' +
  space + '</label>\n' +
  space + '<button disabled={busy}');

patch("src/app/page.js", 'href="/terms"', /<a href="\/privacy">Privacy<\/a>/,
  '<a href="/privacy">Privacy</a>\n            <a href="/terms">Terms</a>');