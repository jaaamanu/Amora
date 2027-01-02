// Fill these in before publishing
const registrationNumber = "";
const physicalAddress = "";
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
  ["Matching and chat","Chat opens only when two members show interest in each other. You may block or report anyone. We may read messages connected to a report or safety concern, as described in our privacy notice, and remove members who break these terms."],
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
