import type { Metadata } from "next";
import Link from "next/link";

/*
Same disclosure console as /doto-launcher/privacy: a left rail with product, effective date and
numbered navigation, then one continuous document. Every statement here is checked against the
ferro-launcher repo (dev.dbdoo.ferro); update it when the app's data practices change.
*/

export const metadata: Metadata = {
  title: "FERROFLUID Launcher Privacy Policy | dbdoo.dev",
  description:
    "Privacy policy for FERROFLUID Launcher on Google Play: what it reads on your phone, the weather and lyrics services it contacts, health data, permissions, storage and deletion.",
  alternates: {
    canonical: "/ferrofluid-launcher/privacy",
  },
  openGraph: {
    title: "FERROFLUID Launcher Privacy Policy",
    description:
      "How FERROFLUID Launcher handles local data, optional access, external services, and deletion.",
    url: "https://dbdoo.dev/ferrofluid-launcher/privacy",
    siteName: "dbdoo.dev",
    type: "website",
  },
};

export const dynamic = "force-static";

const sections = [
  ["01", "Overview", "overview"],
  ["02", "Data and features", "data-and-features"],
  ["03", "External services", "external-services"],
  ["04", "Permissions and access", "permissions"],
  ["05", "Health data", "health-data"],
  ["06", "Storage and backup", "storage-and-backup"],
  ["07", "Retention and deletion", "retention-and-deletion"],
  ["08", "Children, security and changes", "security-and-changes"],
] as const;

const localFeatures = [
  {
    name: "Apps on your phone",
    detail:
      "FERROFLUID Launcher reads the list of installed apps, their names and icons so it can show and open them as your home screen. Your layout, folders and tile sizes are saved on your device.",
  },
  {
    name: "Notifications and music",
    detail:
      "If you allow notification access, Android passes FERROFLUID Launcher your active notifications and now-playing media so the Messages and Music tiles can show them. They are kept in memory for the live tiles and are never uploaded.",
  },
  {
    name: "Calendar",
    detail:
      "With calendar permission, the Calendar tile reads your upcoming events and can add an event you create from the tile. Events stay in your phone's calendar; FERROFLUID Launcher does not copy them anywhere else.",
  },
  {
    name: "Music wave",
    detail:
      "The music wave reads live audio levels of what your phone is playing through Android's visualizer. Android files this under the microphone permission, but the app never records the microphone, and audio is not saved or uploaded.",
  },
  {
    name: "Settings and personalization",
    detail:
      "Tile layout, appearance choices, the weather place you pick and other preferences are stored on your device.",
  },
] as const;

const permissions = [
  ["Installed apps", "Listing and opening your apps from the home screen and the A to Z drawer."],
  ["Notifications", "Messages and Music tiles, notification badges and media controls."],
  ["Calendar (read and write)", "Showing upcoming events and adding an event you create from the Calendar tile."],
  ["Approximate location", "Weather for where you are. Optional: you can search for a city instead."],
  ["Microphone / audio", "Live audio levels for the music wave; nothing is recorded or saved."],
  ["Health Connect", "Read-only steps, sleep, heart rate and resting heart rate for the health tiles."],
  ["Uninstall apps", "Uninstalling an app from the drawer, through Android's own confirmation."],
  ["Shizuku", "Optional. Only if you install Shizuku yourself and allow the app there: a higher-fidelity music wave and direct Bluetooth, Wi-Fi and battery saver switches on the Battery tile."],
] as const;

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-7 flex items-baseline gap-4 border-b border-neutral-800 pb-4">
      <span className="font-mono text-xs tracking-[0.2em] text-cyan-400">{number}</span>
      <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
    </div>
  );
}

const link =
  "text-cyan-300 underline decoration-cyan-800 underline-offset-4 hover:decoration-cyan-300";

export default function FerrofluidLauncherPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-neutral-950 font-sans text-neutral-200 selection:bg-cyan-300 selection:text-neutral-950">
      <a
        href="#policy"
        className="sr-only z-50 bg-white px-4 py-3 text-neutral-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to privacy policy
      </a>

      <div className="mx-auto grid min-h-screen max-w-6xl lg:grid-cols-[19rem_1fr]">
        <aside className="border-b border-neutral-800 px-6 py-8 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:px-8 lg:py-10">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center font-mono text-xs tracking-[0.16em] text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            ← DBDOO.DEV
          </Link>

          <div className="mt-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              FERROFLUID Launcher
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">Privacy policy</h1>
            <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-400">
              Effective December 11, 2026
              <br />
              Version 1.0
            </p>
            <p className="mt-5 max-w-sm text-sm leading-6 text-neutral-300 lg:hidden">
              Local-first. No ads, no account, and no analytics or crash reporting.
            </p>
          </div>

          <nav aria-label="Privacy policy sections" className="mt-9">
            <ol className="grid grid-cols-2 gap-1 lg:grid-cols-1">
              {sections.map(([number, label, id]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="group flex min-h-11 items-center gap-3 border-l border-neutral-800 px-3 text-sm text-neutral-400 transition-colors hover:border-cyan-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    <span className="font-mono text-[10px] text-neutral-600 group-hover:text-cyan-400">
                      {number}
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <p className="mt-8 hidden text-xs leading-5 text-neutral-500 lg:absolute lg:bottom-10 lg:left-8 lg:right-8 lg:block">
            Operated by Dan Brandt
            <br />
            <a
              href="mailto:dbdoo.dev@gmail.com"
              className="inline-flex min-h-11 items-center text-neutral-300 underline decoration-neutral-700 underline-offset-4 hover:decoration-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              dbdoo.dev@gmail.com
            </a>
          </p>
        </aside>

        <article id="policy" className="px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="max-w-3xl">
            <section id="overview" className="scroll-mt-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
                Plain-language policy
              </p>
              <p className="mt-5 max-w-2xl text-2xl font-medium leading-[1.35] tracking-tight text-white sm:text-4xl">
                FERROFLUID Launcher is a local-first Android home screen. It has no ads, no account,
                and no analytics or crash reporting. Only two things ever leave your phone: a place
                for the weather, and the song that is playing, to fetch its lyrics.
              </p>
              <p className="mt-7 max-w-2xl text-base leading-7 text-neutral-400 sm:text-lg sm:leading-8">
                Sensitive access is optional and tied to a tile you choose to use. Everything else it
                reads is processed on your device and never sent to the developer or anyone else.
              </p>
              <p className="mt-4 max-w-2xl font-mono text-xs leading-6 text-neutral-500">
                This policy covers the Google Play app with package ID dev.dbdoo.ferro.
              </p>
              <div className="mt-9 border-y border-neutral-800 py-6">
                <dl className="grid gap-6 sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                      Advertising
                    </dt>
                    <dd className="mt-2 text-sm text-white">None</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                      Developer analytics
                    </dt>
                    <dd className="mt-2 text-sm text-white">None</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                      Data sale
                    </dt>
                    <dd className="mt-2 text-sm text-white">Never</dd>
                  </div>
                </dl>
              </div>
            </section>

            <section id="data-and-features" className="scroll-mt-8 pt-20">
              <SectionHeading number="02" title="Data and features" />
              <div className="divide-y divide-neutral-800">
                {localFeatures.map((feature) => (
                  <div key={feature.name} className="grid gap-3 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                    <h3 className="text-sm font-medium leading-6 text-white">{feature.name}</h3>
                    <p className="text-sm leading-7 text-neutral-400">{feature.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="external-services" className="scroll-mt-8 pt-20">
              <SectionHeading number="03" title="External services" />
              <div className="space-y-9 text-sm leading-7 text-neutral-400">
                <div>
                  <h3 className="text-base font-medium text-white">Weather</h3>
                  <p className="mt-2">
                    The weather tile sends the coordinates of your approximate location, or of the
                    city you chose, to{" "}
                    <a href="https://open-meteo.com/en/terms" target="_blank" rel="noreferrer" className={link}>
                      Open-Meteo
                    </a>{" "}
                    to get a forecast. When you search for a city, the name you type is sent to
                    Open-Meteo&apos;s geocoding service to find it. Requests use HTTPS and carry no
                    name, account or device ID. Open-Meteo receives ordinary network information such
                    as your IP address and handles requests under its own terms. Weather data by
                    Open-Meteo.com, licensed under{" "}
                    <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className={link}>
                      CC BY 4.0
                    </a>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="text-base font-medium text-white">Lyrics</h3>
                  <p className="mt-2">
                    To show synced lyrics, the music tile sends the title, artist, album and length of the
                    song that is playing to{" "}
                    <a href="https://lrclib.net" target="_blank" rel="noreferrer" className={link}>
                      LRCLIB
                    </a>
                    , a free public lyrics database. No account or device ID is sent.
                  </p>
                </div>
                <div>
                  <h3 className="text-base font-medium text-white">Web searches you start</h3>
                  <p className="mt-2">
                    Some taps, such as searching from the home screen, open a Google Search page in
                    your browser. That search is handled by Google and your browser under their own
                    privacy policies.
                  </p>
                </div>
              </div>
            </section>

            <section id="permissions" className="scroll-mt-8 pt-20">
              <SectionHeading number="04" title="Permissions and access" />
              <p className="mb-7 text-sm leading-7 text-neutral-400">
                Each permission is asked for when you use the tile that needs it. You can deny or
                revoke any of them in Android&apos;s settings; the related tile stops or falls back.
              </p>
              <dl className="divide-y divide-neutral-800 border-y border-neutral-800">
                {permissions.map(([name, purpose]) => (
                  <div key={name} className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
                    <dt className="font-mono text-xs text-white">{name}</dt>
                    <dd className="text-sm leading-6 text-neutral-400">{purpose}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 text-sm leading-7 text-neutral-400">
                Shizuku is a separate app made by someone else, with its own policy at{" "}
                <a href="https://shizuku.rikka.app/" target="_blank" rel="noreferrer" className={link}>
                  shizuku.rikka.app
                </a>
                . FERROFLUID Launcher only uses it if you install it and allow the app inside
                Shizuku. Nothing read through it is recorded or sent anywhere.
              </p>
            </section>

            <section id="health-data" className="scroll-mt-8 pt-20">
              <SectionHeading number="05" title="Health data" />
              <div className="space-y-5 text-sm leading-7 text-neutral-400">
                <p>
                  The health tiles can show your steps, sleep, heart rate and resting heart rate. They
                  are optional: if you never grant health access, nothing is read.
                </p>
                <p>
                  <span className="text-white">What it reads.</span> With your permission the app
                  reads these records from Health Connect, including recent history, so the tiles can
                  show today and the past week. Access is read-only; it never writes, changes or
                  deletes health records.
                </p>
                <p>
                  <span className="text-white">Where it goes.</span> Readings are kept on your phone,
                  in memory and in a small cache in the app&apos;s private storage so the tiles show
                  immediately. That cache is excluded from Android backup. Health data is never
                  uploaded, shared with anyone including the developer, used for advertising or
                  profiling, or sent to analytics.
                </p>
                <p>
                  <span className="text-white">Turning it off.</span> Revoke access in Health
                  Connect or Android settings at any time. Clearing the app&apos;s storage or
                  uninstalling it deletes the cache. Records held by Health Connect and your source
                  apps are not affected.
                </p>
              </div>
            </section>

            <section id="storage-and-backup" className="scroll-mt-8 pt-20">
              <SectionHeading number="06" title="Storage and backup" />
              <div className="space-y-5 text-sm leading-7 text-neutral-400">
                <p>
                  Your layout, settings and chosen weather place are stored in the app&apos;s private
                  storage on your device. If Android backup is on, Android may copy these settings to
                  your Google account backup under your device and account settings. Health readings
                  are excluded.
                </p>
              </div>
            </section>

            <section id="retention-and-deletion" className="scroll-mt-8 pt-20">
              <SectionHeading number="07" title="Retention and deletion" />
              <div className="space-y-5 text-sm leading-7 text-neutral-400">
                <p>
                  Local data stays until you change it, clear the app&apos;s storage, or uninstall
                  the app. Live notification, music and audio data is kept only while a tile needs
                  it.
                </p>
                <p>
                  You can delete everything from{" "}
                  <span className="text-neutral-200">Android App info → Storage &amp; cache → Clear storage</span>
                  , or by uninstalling. There is no account and no developer-held data to request.
                </p>
              </div>
            </section>

            <section id="security-and-changes" className="scroll-mt-8 pt-20">
              <SectionHeading number="08" title="Children, security and changes" />
              <div className="space-y-5 text-sm leading-7 text-neutral-400">
                <p>FERROFLUID Launcher is not directed at children under 13.</p>
                <p>
                  The app keeps data on your device and sends only what is described above, over
                  HTTPS. No software can guarantee absolute security, but there is no developer data
                  store holding your launcher content.
                </p>
                <p>
                  This policy may be updated when the app&apos;s features or data practices change.
                  The current version will stay at this URL with a revised effective date.
                </p>
              </div>

              <div className="mt-12 border-t border-neutral-800 pt-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
                  Questions or privacy requests
                </p>
                <a
                  href="mailto:dbdoo.dev@gmail.com"
                  className="mt-4 inline-flex min-h-11 items-center text-lg font-medium text-white underline decoration-neutral-700 underline-offset-8 transition-colors hover:text-cyan-300 hover:decoration-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                >
                  dbdoo.dev@gmail.com
                </a>
              </div>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
