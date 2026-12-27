import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SayTone: Support",
  alternates: { canonical: "https://dasecure.com/saytone" },
  description:
    "Help for SayTone, the app that teaches the sounds of Thai, Tagalog, Indonesian, Japanese, Korean, Vietnamese and Chinese: voices, the speech check, purchases, and how to contact us.",
};

export default function SayToneSupportPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/" className="text-gray-500 hover:text-white transition text-sm mb-6 inline-block">
          ← DaSecure Solutions
        </Link>
        <h1 className="text-3xl font-bold mb-2">SayTone: Support</h1>
        <p className="text-gray-500 mb-10">For iPhone and Android. Formerly Thai Phonetic Trainer.</p>
        <div className="max-w-none space-y-8 text-gray-300 leading-relaxed">
          <section>
            <p>
              SayTone teaches you to hear and say seven Asian languages: Thai, Indonesian, Tagalog, Japanese, Korean, Vietnamese and Chinese. Each one starts with its sounds, then 50 everyday phrases, the numbers and five AI tutors.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">I had Thai Phonetic Trainer. What changed?</h2>
            <p>
              It is the same app with a new name and six more languages. Your Thai progress and your Thai purchase carry over. To switch language, tap its name at the top of the screen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">I can&apos;t hear the voice</h2>
            <p>
              Check that the volume is up. The app uses your phone&apos;s own voices, apart from the Thai tutors, who are recorded. On Android, open Settings, search for Text-to-speech, and install the voice data for your language if it is missing. The app&apos;s Settings screen has a test button.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Tagalog and Vietnamese voices</h2>
            <p>
              iPhones have no Tagalog voice or speech recognition yet. There, an Indonesian voice stands in, and you compare your recording by ear. The Vietnamese course teaches southern Vietnamese, but phone voices usually have a northern accent. Where they differ, follow the written guide.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">The app doesn&apos;t hear me</h2>
            <p>
              Allow the microphone and speech recognition when asked, or turn them on for SayTone in your phone&apos;s settings. Speech recognition usually needs an internet connection. Where your phone cannot recognise a language, the app records you so you can compare by ear.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">It says I&apos;m wrong when I&apos;m right</h2>
            <p>
              The app reports what the phone&apos;s speech recognition heard. It checks the word, not the pitch, so treat it as a guide and use the playback to compare.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Purchases</h2>
            <p>
              The sounds of every language are free. Each language has one optional purchase that opens its phrases, numbers and tutors. It is a single payment, not a subscription, and it covers that language only. To bring a purchase back on a new phone, open Settings in the app and choose Restore. Refunds are handled by Apple or Google, whichever store you bought from.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Starting again</h2>
            <p>
              Settings, Reset progress clears your progress. Progress is saved on your phone only, so it does not move to a new phone.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Contact</h2>
            <p>
              Email <a href="mailto:info@dasecure.com" className="text-white underline">info@dasecure.com</a>. Read the <Link href="/saytone/privacy" className="text-white underline">privacy policy</Link>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
