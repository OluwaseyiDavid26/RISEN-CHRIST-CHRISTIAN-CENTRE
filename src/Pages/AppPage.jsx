import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Crown,
  Download,
  Library,
  Mic,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import fallbackRelease from "../data/imperialWorldFallback.json";
import { isImperialWorldRelease } from "../data/imperialWorldRelease";

const releaseDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const features = [
  {
    icon: BookOpen,
    title: "The whole Bible, offline",
    body: "Read the King James Version, American Standard Version and Berean Standard Bible offline. Adjust type size, line spacing and reading themes.",
  },
  {
    icon: CalendarDays,
    title: "Reading plans that fit",
    body: "Follow the shared Daily Scripture Programme or choose a plan for a season of prayer, wisdom or foundations.",
  },
  {
    icon: Users,
    title: "Study groups",
    body: "Discuss passages, share lessons and pray together. Creators and moderators keep the space gracious.",
  },
  {
    icon: Video,
    title: "Live sessions",
    body: "Join meetings and broadcasts in the app. Audience cameras and microphones start off during broadcasts.",
  },
  {
    icon: Library,
    title: "Christian library",
    body: "Public-domain classics and permitted study resources, with progress and offline downloads.",
  },
  {
    icon: Sparkles,
    title: "Knowledge Centre",
    body: "Look up a word, explore the biblical lexicon or search the encyclopedia.",
  },
];

const stats = [
  { value: "66", label: "books" },
  { value: "1,189", label: "chapters" },
  { value: "3", label: "offline translations" },
  { value: "0", label: "ads" },
];

const faqs = [
  {
    q: "Is the app free?",
    a: "Yes. The Imperial World is free to download and use. There are no adverts and no paid tiers for reading, plans, groups or the library.",
  },
  {
    q: "Do I need an account?",
    a: "You can continue as a guest and read immediately. An account — by email or with Google — keeps your profile, notes, groups, courses and saved work synced to the cloud and across devices.",
  },
  {
    q: "Which Bible translations are included?",
    a: "The King James Version, American Standard Version and Berean Standard Bible are available offline. The reader links to other listed editions for online reading.",
  },
  {
    q: "Why does Android warn about installing?",
    a: "This is a direct download rather than a Play Store install, so Android asks you to allow installs from your browser or file manager. The app is signed and the download is served over HTTPS.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. Scripture, saved notes, plans and downloaded library resources work without a connection. Live sessions and online Bible editions need an internet connection.",
  },
];

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[310px]">
      <div className="absolute -inset-8 rounded-[60px] bg-[#D4B56B]/20 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[46px] border border-white/15 bg-[#0A1424] p-[10px] shadow-2xl shadow-black/50">
        <div className="relative overflow-hidden rounded-[38px] bg-[#F7F5EF]">
          <div className="relative h-[230px] overflow-hidden">
            <img src="/app-welcome.jpg" alt="Sunrise over hills with a golden cross" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B1B33]/25 via-transparent to-[#F7F5EF]" />
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[#F7F5EF]/85 px-2 py-1 backdrop-blur">
              <img src="/app-icon.png" alt="" className="h-6 w-6 rounded-full" />
              <span className="font-outfit text-[7px] font-semibold tracking-[0.18em] text-[#0B1B33]">THE IMPERIAL WORLD</span>
            </div>
          </div>
          <div className="-mt-6 px-5 pb-6 text-center">
            <p className="font-outfit text-[7px] font-semibold tracking-[0.28em] text-[#A0813C]">WELCOME TO</p>
            <h3 className="mt-1 font-playfair text-[24px] font-bold leading-[1.05] text-[#0B1B33]">
              THE IMPERIAL
              <br />
              WORLD
            </h3>
            <p className="mx-auto mt-2 max-w-[190px] font-outfit text-[8px] leading-relaxed text-[#5B6472]">
              Sign in to continue. Scripture, study, fellowship and teaching in one place.
            </p>
            <div className="mt-4 space-y-2">
              <div className="rounded-lg bg-[#1E3A8A] py-2.5 font-outfit text-[9px] font-semibold text-white">Log In</div>
              <div className="rounded-lg bg-[#D4B56B] py-2.5 font-outfit text-[9px] font-semibold text-[#231A08]">Create Account</div>
              <div className="rounded-lg border border-[#E2DED4] bg-white py-2.5 font-outfit text-[9px] font-medium text-[#1E3A8A]">
                Continue as Guest
              </div>
            </div>
            <p className="mt-3 font-outfit text-[7px] text-[#8A8F98]">Forgot Password?</p>
          </div>
        </div>
      </div>
      <div className="absolute -right-5 top-24 hidden rounded-2xl border border-[#D4B56B]/30 bg-[#0F2138]/95 px-3 py-2.5 shadow-xl backdrop-blur sm:block">
        <p className="font-outfit text-[7px] font-semibold tracking-[0.2em] text-[#D4B56B]">TODAY</p>
        <p className="font-playfair text-[11px] font-semibold text-white">John 3:16</p>
        <p className="font-outfit text-[7px] text-white/55">Daily Scripture</p>
      </div>
    </div>
  );
}

export default function AppPage() {
  const [open, setOpen] = useState(null);
  const [release, setRelease] = useState(fallbackRelease);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/imperial-world/latest.json", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((latest) => {
        if (isImperialWorldRelease(latest) && latest.versionCode >= fallbackRelease.versionCode) {
          setRelease(latest);
        }
      })
      .catch(() => {
        // The page keeps its verified fallback release.
      });
    return () => controller.abort();
  }, []);

  const size = `${Math.round(release.sizeBytes / 1_000_000)} MB`;
  const released = releaseDateFormat.format(new Date(release.releasedAt));

  return (
    <div className="bg-[#F7F5EF]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1B33] pt-32 pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 opacity-[0.06]" aria-hidden="true">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #D4B56B 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        </div>
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#D4B56B]/10 blur-[120px]" aria-hidden="true" />
        <div className="absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#1E3A8A]/40 blur-[110px]" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4B56B]/30 bg-[#D4B56B]/10 px-4 py-1.5">
              <Crown size={13} className="text-[#D4B56B]" />
              <span className="font-outfit text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4B56B]">
                The Imperial World · Android App
              </span>
            </div>
            <h1 className="mt-6 font-playfair text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">
              Scripture, study and fellowship,
              <span className="text-[#D4B56B]"> in one place.</span>
            </h1>
            <p className="mt-6 max-w-xl font-outfit text-base leading-relaxed text-white/65">
              A Christian home for the Word. Read the Bible offline, follow a plan, learn with a
              study group, join a live session and grow in knowledge — grounded in Scripture,
              never in scores.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={release.apkUrl}
                download
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#D4B56B] px-7 py-4 font-outfit text-sm font-semibold text-[#231A08] transition-all hover:bg-[#E3C985] hover:shadow-lg hover:shadow-[#D4B56B]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B56B]"
              >
                <Download size={18} className="transition-transform group-hover:translate-y-0.5" />
                Download for Android
              </a>
              <a
                href="#install"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-outfit text-sm font-medium text-white/80 transition-colors hover:border-[#D4B56B]/50 hover:text-white"
              >
                How to install
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-outfit text-[11px] text-white/45">
              <span className="flex items-center gap-1.5">
                <Smartphone size={12} /> Version {release.version}
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span>Android 7.0+</span>
              <span className="h-3 w-px bg-white/15" />
              <span>{size}</span>
              <span className="h-3 w-px bg-white/15" />
              <span>Updated {released}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-6">
              {["Free to use", "No adverts", "Public-domain Scripture", "Works offline"].map((item) => (
                <span key={item} className="flex items-center gap-1.5 font-outfit text-[11px] text-white/55">
                  <Check size={12} className="text-[#D4B56B]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-[#E6E1D5] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#EFEBE1] px-6 sm:grid-cols-4 lg:px-12">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-8 text-center">
              <p className="font-playfair text-3xl font-bold text-[#0B1B33]">{s.value}</p>
              <p className="mt-1 font-outfit text-[10px] uppercase tracking-[0.18em] text-[#8A8F98]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-outfit text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A0813C]">
            Everything in one place
          </p>
          <h2 className="mt-3 font-playfair text-3xl font-bold leading-tight text-[#0B1B33] sm:text-4xl">
            Built for the whole journey
          </h2>
          <p className="mt-4 font-outfit text-[15px] leading-relaxed text-[#5B6472]">
            From a quiet morning reading to leading a study group, the app carries the same
            Scripture-first rhythm. Reading progress is a private record to help you return to the
            text — never a score of spiritual maturity.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-[#E6E1D5] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#D4B56B]/60 hover:shadow-xl hover:shadow-[#0B1B33]/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1B33]">
                <f.icon size={19} className="text-[#D4B56B]" />
              </div>
              <h3 className="mt-5 font-playfair text-lg font-semibold text-[#0B1B33]">{f.title}</h3>
              <p className="mt-2 font-outfit text-[13px] leading-relaxed text-[#5B6472]">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Study / teaching band */}
      <section className="bg-[#0B1B33] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-12">
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <img src="/app-scripture.jpg" alt="An open Bible under a warm light" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-[#D4B56B]/25 bg-[#0F2138]/95 p-4 backdrop-blur sm:left-10 sm:right-auto sm:w-[300px]">
              <p className="font-outfit text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D4B56B]">
                Daily Scripture
              </p>
              <p className="mt-1 font-playfair text-xl font-semibold text-white">John 3:16</p>
              <p className="mt-1 font-outfit text-[10px] leading-relaxed text-white/55">
                Read at your own pace. Mark it complete only when you are ready.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="font-outfit text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4B56B]">
              For readers, students and teachers
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold leading-tight text-white sm:text-4xl">
              A study space that goes deeper
            </h2>
            <p className="mt-5 font-outfit text-[15px] leading-relaxed text-white/60">
              The Teaching Studio keeps sermons, Bible studies and articles in one place, with
              Scripture insertion and PDF export. Courses carry modules and lessons. The Knowledge
              Centre brings a dictionary, lexicon, encyclopedia and an offline study assistant
              alongside the text.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Highlight, note and bookmark as you read",
                "Create and lead study groups with clear roles",
                "Prepare and export teaching documents",
                "Build courses and review them before publication",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 font-outfit text-[13px] text-white/70">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#D4B56B]/15">
                    <Check size={10} className="text-[#D4B56B]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Install */}
      <section id="install" className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="font-outfit text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A0813C]">Installation</p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-[#0B1B33] sm:text-4xl">
              Three steps to begin
            </h2>
            <p className="mt-4 font-outfit text-[14px] leading-relaxed text-[#5B6472]">
              The app installs directly on Android. You do not need a Play Store account. If you
              are on iPhone, the app is not yet available — this release is Android only.
            </p>
            <a
              href={release.apkUrl}
              download
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#1E3A8A] px-6 py-3.5 font-outfit text-sm font-semibold text-white transition-colors hover:bg-[#16306F]"
            >
              <Download size={16} />
              Download APK · {size}
            </a>
            <p className="mt-3 font-outfit text-[10px] text-[#8A8F98]">Version {release.version} · Updated {released}</p>
          </div>

          <ol className="space-y-4">
            {[
              {
                title: "Download the APK",
                body: "Tap the download button on this page. Keep the file in your Downloads folder.",
              },
              {
                title: "Allow the install",
                body: "Open the file. Android may ask you to allow installs from your browser or file manager. This is normal for apps installed outside the Play Store.",
              },
              {
                title: "Sign in or continue as a guest",
                body: "Sign in with email or Google, or start reading as a guest. The three offline Bible editions are ready to read.",
              },
            ].map((step, i) => (
              <li key={step.title} className="flex gap-5 rounded-2xl border border-[#E6E1D5] bg-white p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B1B33] font-playfair text-sm font-bold text-[#D4B56B]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-outfit text-sm font-semibold text-[#0B1B33]">{step.title}</h3>
                  <p className="mt-1 font-outfit text-[12.5px] leading-relaxed text-[#5B6472]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E6E1D5] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-center font-outfit text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A0813C]">
            Questions
          </p>
          <h2 className="mt-3 text-center font-playfair text-3xl font-bold text-[#0B1B33]">
            Before you install
          </h2>
          <div className="mt-10 divide-y divide-[#EFEBE1] border-y border-[#EFEBE1]">
            {faqs.map((faq, i) => (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  aria-expanded={open === i}
                >
                  <span className="font-outfit text-sm font-semibold text-[#0B1B33]">{faq.q}</span>
                  <ChevronDown
                    size={17}
                    className={`shrink-0 text-[#A0813C] transition-transform ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                {open === i ? (
                  <p className="pb-5 pr-8 font-outfit text-[13px] leading-relaxed text-[#5B6472]">{faq.a}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-[#0B1B33] py-20">
        <div className="absolute inset-0 opacity-[0.05]" aria-hidden="true">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #D4B56B 1px, transparent 0)", backgroundSize: "26px 26px" }} />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <Crown size={28} className="mx-auto text-[#D4B56B]" />
          <h2 className="mt-5 font-playfair text-3xl font-bold text-white sm:text-4xl">
            Grounded in the Word.
            <br />
            Growing in Knowledge.
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-outfit text-[14px] leading-relaxed text-white/55">
            Begin with a single reading. The app will meet you there, whether you have five minutes
            or an hour.
          </p>
          <a
            href={release.apkUrl}
            download
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#D4B56B] px-7 py-4 font-outfit text-sm font-semibold text-[#231A08] transition-colors hover:bg-[#E3C985]"
          >
            <Download size={17} />
            Download The Imperial World
          </a>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-outfit text-[10.5px] text-white/40">
            <span className="flex items-center gap-1.5"><ShieldCheck size={12} /> Signed release</span>
            <span className="flex items-center gap-1.5"><BookOpen size={12} /> Public-domain Scripture</span>
            <span className="flex items-center gap-1.5"><Mic size={12} /> Camera and mic only in live rooms</span>
          </div>
          <p className="mt-8 font-outfit text-[10px] text-white/30">
            Scripture quotations are from the King James Version and American Standard Version,
            both in the public domain. Read the{" "}
            <Link to="/privacy" className="underline hover:text-[#D4B56B]">privacy policy</Link>{" "}
            and{" "}
            <Link to="/terms" className="underline hover:text-[#D4B56B]">terms of use</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
