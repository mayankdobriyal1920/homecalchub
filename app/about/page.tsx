import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Home Calculator Hub: who we are, how the calculators work, our assumptions, editorial standards and contact information.",
  alternates: { canonical: "/about" },
  openGraph: { url: "https://homecalchub.online/about" },
};

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <article className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">About Home Calculator Hub</h1>
        <p className="mt-4 text-white/70">
          Home Calculator Hub is a small, focused set of home-improvement calculators that help
          homeowners, DIY users and contractors estimate project quantities and plan material
          purchases. The site is built around a simple idea: a calculator should show its work.
          Every result includes a calculation breakdown and the assumptions behind it, so you can
          verify the math instead of trusting a black box.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Who the site is for</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Homeowners planning a renovation and trying to budget materials.</li>
          <li>DIY users who want to estimate quantities before going to the store.</li>
          <li>Small contractors and tradespeople who need a quick sanity check on numbers.</li>
          <li>Home improvement researchers comparing project scope and approximate requirements.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">How the calculators work</h2>
        <p className="mt-2 text-white/70">
          Every calculator runs in your browser. There is no account, no upload and no server-side
          processing of your measurements. The math is performed by pure, tested functions that
          reject invalid input and return unrounded numbers; rounding only happens at display time.
          Your data stays on your device.
        </p>
        <p className="mt-3 text-white/70">
          Inputs are validated before calculation, and results update only when the input is valid.
          Each calculator states its assumptions and limitations, and none of them claim to replace
          manufacturer instructions, contractor advice, structural engineering, permits or local
          code requirements.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Units and defaults</h2>
        <p className="mt-2 text-white/70">
          US customary units are the default: feet, inches, yards and square feet. Several
          calculators also support metric units. You can switch units within a calculator where
          supported, and the results update accordingly.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Editorial standards</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Formulas are documented in the code and in the guides, and are cross-checked against standard references.</li>
          <li>Each calculator includes assumptions, limitations, a worked example, FAQs and common mistakes.</li>
          <li>Content is written for clarity, not for search-engine padding. We do not publish pages without a genuine, useful purpose.</li>
          <li>Prices, where used, are user-entered only. We do not present market prices as facts.</li>
          <li>Guides and calculators are reviewed and updated as needed; the last-reviewed date is shown on each guide.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">What we do not do</h2>
        <p className="mt-2 text-white/70">
          We do not provide structural engineering, load-bearing design, construction drawings,
          automated contractor quotes, guaranteed local prices, permit determinations or
          code-compliance advice. We do not collect personal project details, and we do not sell
          your data. See the{" "}
          <Link href="/privacy-policy" className="text-orange-300 underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/disclaimer" className="text-orange-300 underline">
            Disclaimer
          </Link>{" "}
          for details.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Contact</h2>
        <p className="mt-2 text-white/70">
          Found an error, have a suggestion, or want to propose a new calculator? Reach out via
          email. We read every message and correct mistakes promptly.
        </p>
        <p className="mt-3 text-white/80">
          Email:{" "}
          <a href="mailto:hello@homecalchub.online" className="text-orange-300 underline">
            hello@homecalchub.online
          </a>
        </p>

        <p className="mt-6 text-white/70">
          Start with the{" "}
          <Link href="/calculators" className="text-orange-300 underline">
            calculators
          </Link>{" "}
          or read the{" "}
          <Link href="/guides" className="text-orange-300 underline">
            guides
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
