import Logo from "../Logo";
export const metadata = { title: "Privacy notice | Amora" };

const email = "admin@amoravibe.com";

const sections = [
  ["Who we are", "Amora is operated by Major Tech Trading (Pty) Ltd, South Africa. We are the responsible party under the Protection of Personal Information Act (POPIA). Our Information Officer is Brian Puwe Mandla."],
  ["What we collect", "For the waiting list: your email address and the date you joined. For an account: your email address, password (stored in scrambled form), date of birth, and any first name, description and profile photo you add. We remove location and camera data from photos before saving them. Your browser stores a token to keep you logged in. Our hosting providers may also record technical data, such as your IP address and browser type, to run and protect the website."],
  ["Why we collect it", "To send launch news to the waiting list, based on your consent. To create and run your account, check that you are at least 18, send account emails and keep the website secure. Giving us this information is voluntary, but we cannot add you to the list or open an account without the required details."],
  ["Who we share it with", "We do not sell your information. Supabase stores our waiting list and accounts and photos, and Vercel hosts our website. They may process information outside South Africa. We may also disclose information where the law requires it."],
  ["How long we keep it", "Waiting list details are kept until you ask us to remove them or the list is no longer needed. Account details are kept until you delete your account. Copies may remain for a limited time in our providers’ backups and logs."],
  ["Your rights", "You may ask to see, correct or delete your information, object to our use of it, or withdraw your consent at any time. You can delete your account on your account page. For anything else, including leaving the waiting list, email us."],
  ["Age", "Amora is only for people aged 18 and over."],
  ["Matching, messages and safety","Approved testers can see each other’s first name, description and photo. We record who you show interest in, your matches, the messages you send, who you block and any report you make. We use this to run matching and chat and to keep members safe."],
  ["Who can read your messages","Your match can read what you send. Messages are not end-to-end encrypted, so we can technically access them. We only look at them to investigate a report or safety concern, fix a fault or meet a legal duty."],
  ["Deleting matches and messages","Deleting your account also deletes your likes, blocks and messages, including messages in your matches’ conversations. A report’s reason and date may be kept after an account is deleted. Blocking someone hides a conversation but does not delete it."],
];

export default function Privacy() {
  return (
    <main className="min-h-screen bg-[#FBF1F2] text-[#2A0C26]">
      <div className="mx-auto flex max-w-2xl flex-col gap-8 px-6 py-16 leading-relaxed">
        <Logo className="text-2xl font-semibold" />
        <h1 className="text-4xl font-semibold">Privacy notice</h1>
        <p>Last updated: 1 January 2027</p>
        {sections.map(([title, text]) => (
          <section key={title}>
            <h2 className="mb-2 text-xl font-semibold">{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <section>
          <h2 className="mb-2 text-xl font-semibold">Contact and complaints</h2>
          <p>Contact us at <a href={`mailto:${email}`} className="underline">{email}</a>.</p>
          <p>
            You may also complain to the Information Regulator, JD House, 27 Stiemens Street,
            Braamfontein, Johannesburg, at POPIAComplaints@inforegulator.org.za.
          </p>
        </section>
      </div>
    </main>
  );
}