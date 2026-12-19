const sections = [
  {
    title: "Who we are",
    body: "The Imperial World is a Bible reading, study and community app. This policy explains what the app stores, why, and the choices you have. Questions can be sent to the support address shown on the app download page.",
  },
  {
    title: "What the app stores on your device",
    body: "Account name, email address and a salted hash of your password (never the password itself); your reading position, plan progress, highlights, bookmarks, notes, saved documents and settings; and the groups, posts, courses and other content you create. The sign-in session is kept in Android Keystore-backed secure storage. The app contains no advertising SDK and no third-party analytics or tracking SDK.",
  },
  {
    title: "Cloud sync",
    body: "When you sign in to an online account, the app syncs your profile and study data with The Imperial World sync server. Shared content you create (groups, posts, announcements, library and course records) is visible to other members of the app. Personal study data (reading progress, highlights, bookmarks, notes, plans and saved documents) is visible only to your account. Passwords are stored only as salted scrypt hashes; session tokens are stored hashed and expire after 30 days.",
  },
  {
    title: "Sign in with Google",
    body: "If you choose Continue with Google, Google opens its own account picker and shares your name, email address and profile picture with us. We use these only to create or sign in to your account. We do not receive your Google password and we do not access your Gmail, Drive or other Google data.",
  },
  {
    title: "What we do not do",
    body: "We do not sell or rent your personal data. We do not show adverts. Reading activity is never presented as a score of spiritual maturity and is never shared publicly.",
  },
  {
    title: "Network connections",
    body: "The app contacts the network only for: signing in and syncing with The Imperial World server; Sign in with Google; optional opening of Jitsi meeting rooms, dictionary look-ups, research links or an AI endpoint that you configure yourself; and sharing or support links you open.",
  },
  {
    title: "Retention and deletion",
    body: "Uninstalling the app removes the data stored on your device. To delete your online account and synced data, contact support from the email address linked to the account. You can sign out at any time; signing out removes the session but keeps local reading data on the device.",
  },
  {
    title: "Security",
    body: "Traffic between the app and the sync server is encrypted with HTTPS in production. Passwords are salted and hashed, and access to synced data is restricted to the owning account. No method of transmission or storage is completely secure, but we work to protect your information.",
  },
  {
    title: "Children",
    body: "The app is intended for a general Christian audience and is not directed at children under 13. If you believe a child has created an account, contact us and we will help remove it.",
  },
  {
    title: "Changes",
    body: "We may update this policy as the app develops. Material changes will be shown on this page with a new effective date.",
  },
];

export default function Privacy() {
  return (
    <main className="min-h-screen bg-[#0B1B33] px-5 pb-24 pt-32 text-[#F7F5EF]">
      <div className="mx-auto max-w-3xl">
        <p className="font-outfit text-xs font-semibold tracking-[0.28em] text-[#D4B56B]">THE IMPERIAL WORLD</p>
        <h1 className="mt-3 font-serif text-4xl text-white sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-white/60">Effective 19 December 2026</p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-serif text-2xl text-[#D4B56B]">{s.title}</h2>
              <p className="mt-2 text-[15px] leading-7 text-white/80">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
