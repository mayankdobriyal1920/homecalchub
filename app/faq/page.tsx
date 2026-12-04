import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Frequently asked questions about Home Calculator Hub calculators, units, privacy, accuracy and advertising.",
  alternates: { canonical: "/faq" },
  openGraph: { url: "https://homecalchub.online/faq" },
};

const FAQS = [
  {
    q: "Are the calculators free to use?",
    a: "Yes. Every calculator is free and requires no account or sign-up.",
  },
  {
    q: "Do you store my measurements?",
    a: "No. Calculations run in your browser and your inputs are not sent to a server. The renovation budget tool may store data locally in your browser so you can return to it; that data stays on your device.",
  },
  {
    q: "Are the results exact?",
    a: "No. Results are planning estimates based on the inputs and assumptions shown. Real projects vary with site conditions, product specifications and local requirements. Always verify before purchasing materials or beginning work.",
  },
  {
    q: "Can I change the waste percentage?",
    a: "Yes. Waste allowances are fully editable. Defaults are planning assumptions, not rules.",
  },
  {
    q: "Do the calculators support metric units?",
    a: "Several do. Where supported, you can switch units within the calculator and the results update consistently.",
  },
  {
    q: "Do you provide contractor quotes?",
    a: "No. We do not provide automated quotes or guarantee local prices. Prices in the budget calculator are user-entered only.",
  },
  {
    q: "Can I use the results for permits or engineering?",
    a: "No. The calculators are planning estimators and are not a substitute for manufacturer instructions, contractor advice, structural engineering, permits or local code requirements.",
  },
  {
    q: "How do I report an error?",
    a: "Email hello@homecalchub.online with the calculator name, your inputs and the expected result. We correct mistakes promptly.",
  },
  {
    q: "How is the site funded?",
    a: "The site may display advertising to support free access. Advertising does not influence calculator results or content.",
  },
];

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <div className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">Frequently Asked Questions</h1>
        <p className="mt-3 text-white/70">
          Common questions about the calculators, privacy, accuracy and the site.
        </p>
        <div className="mt-6 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="glass rounded-xl p-4">
              <summary className="cursor-pointer font-medium text-white">{f.q}</summary>
              <p className="mt-2 text-sm text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-white/70">
          Still have a question?{" "}
          <Link href="/contact" className="text-orange-300 underline">
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
