import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import AdSlot from "@/components/ads/AdSlot";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Practical, in-depth guides for measuring and estimating home renovation projects, with worked examples and links to the relevant calculators.",
  alternates: { canonical: "/guides" },
  openGraph: { url: "https://homecalchub.online/guides" },
};

const GUIDES = [
  {
    href: "/guides/how-to-measure-a-room",
    label: "How to Measure a Room for Flooring",
    tool: "Flooring & Square Footage",
    desc: "Measure simple and irregular rooms, handle alcoves and closets, convert units, and choose waste allowances.",
  },
  {
    href: "/guides/how-to-calculate-concrete-volume",
    label: "How to Calculate Concrete Volume",
    tool: "Concrete Slab",
    desc: "Step-by-step volume math, unit conversions, waste allowances, delivery notes and worked examples.",
  },
  {
    href: "/guides/how-to-estimate-paint-coverage",
    label: "How to Estimate Paint Coverage",
    tool: "Paint",
    desc: "Measure walls and ceilings, account for coats and primer, and adjust for texture and application method.",
  },
  {
    href: "/guides/how-to-measure-a-fence",
    label: "How to Measure a Fence Line",
    tool: "Fence Material",
    desc: "Total length, post spacing, corners, gates, slopes and material counts.",
  },
  {
    href: "/guides/how-to-estimate-deck-board-quantities",
    label: "How to Estimate Deck Board Quantities",
    tool: "Deck Material",
    desc: "Board pitch, linear footage, joist counts, gaps and waste.",
  },
  {
    href: "/guides/how-roof-pitch-affects-roof-area",
    label: "How Roof Pitch Affects Roof Area",
    tool: "Roof Area & Pitch",
    desc: "Pitch notation, slope factor, multiple planes, overhangs and material estimation.",
  },
  {
    href: "/guides/how-to-create-a-renovation-materials-budget",
    label: "How to Create a Renovation Materials Budget",
    tool: "Renovation Budget",
    desc: "Line items, categories, tax, contingency, quotes and tracking actuals.",
  },
];

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
      <div className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">Guides</h1>
        <p className="mt-3 text-white/70">
          Practical guidance that supports each calculator. Each guide includes step-by-step
          instructions, formulas, worked examples and links to the relevant tool. Guides are written
          for homeowners and DIY users, with honest caveats about what the calculators do not
          cover.
        </p>
        <ul className="mt-6 space-y-4">
          {GUIDES.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className="glass block rounded-xl px-4 py-4 transition hover:bg-white/15">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-white">{g.label}</span>
                  <span className="text-xs text-white/50">{g.tool} →</span>
                </div>
                <p className="mt-1 text-sm text-white/70">{g.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <AdSlot />
        </div>
      </div>
    </div>
  );
}
