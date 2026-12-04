import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "How Home Calculator Hub calculators work: formulas, inputs, units, waste allowances, rounding and limitations.",
  alternates: { canonical: "/methodology" },
  openGraph: { url: "https://homecalchub.online/methodology" },
};

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Methodology" }]} />
      <article className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">Methodology</h1>
        <p className="mt-4 text-white/70">
          This page explains how the calculators on this site work, what they assume, and what they
          do not cover. Transparency is part of the product: if you cannot see how a number was
          produced, you should not trust it.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Pure, tested functions</h2>
        <p className="mt-2 text-white/70">
          Every calculation is performed by a small, deterministic function with typed inputs and
          no browser or network dependencies. These functions reject invalid values, return
          unrounded numbers, and are covered by unit tests for normal, boundary and invalid cases.
          Rounding is applied only when the result is displayed.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Inputs and units</h2>
        <p className="mt-2 text-white/70">
          Inputs are entered in the units shown next to each field. US customary units are the
          default; metric is available where supported. Unit conversion happens inside the
          calculation, not in the display layer, so switching units changes the result consistently.
          All inputs are validated before calculation, and invalid input produces a clear error
          message rather than a misleading number.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Waste allowances</h2>
        <p className="mt-2 text-white/70">
          Waste allowances are planning assumptions, not rules. Defaults are chosen to be
          reasonable for typical projects, but every waste field is editable. The planning quantity
          is the geometric quantity multiplied by (1 + waste%). If you know your project needs more
          or less, change the value.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Cost estimates</h2>
        <p className="mt-2 text-white/70">
          Where a cost estimate is offered, it uses only prices you enter. No market data, supplier
          prices or regional averages are implied. The result is a materials-only estimate unless
          stated otherwise. Delivery, labor, permits, taxes and disposal are excluded unless you add
          them as line items in the budget calculator.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Rounding</h2>
        <p className="mt-2 text-white/70">
          Intermediate values are kept at full precision. Display rounding uses sensible precision
          for the quantity: cubic yards to four decimals, square feet to two, counts to whole
          numbers. The breakdown shows the intermediate values so you can reproduce the result
          with a calculator.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">What the calculators do not cover</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Structural engineering or load-bearing design.</li>
          <li>Construction drawings or framing plans.</li>
          <li>Automated contractor quotes or guaranteed local prices.</li>
          <li>Permit, zoning or building-code determinations.</li>
          <li>Site-specific conditions such as soil, moisture, access or weather.</li>
          <li>Manufacturer installation requirements.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">Sources and references</h2>
        <p className="mt-2 text-white/70">
          Formulas are standard geometry and unit conversions, consistent with common construction
          practice. Coverage rates, spacing and allowances referenced in guides are typical values
          found in manufacturer documentation and trade references; always follow the specific
          product's documentation and local code. No proprietary data or third-party content is
          reproduced.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Corrections</h2>
        <p className="mt-2 text-white/70">
          If you find an error in a formula, assumption or guide, please{" "}
          <Link href="/contact" className="text-orange-300 underline">
            contact us
          </Link>
          . We correct mistakes and note the change. Each guide shows a last-reviewed date.
        </p>

        <p className="mt-6 text-white/70">
          See also the{" "}
          <Link href="/disclaimer" className="text-orange-300 underline">
            Disclaimer
          </Link>{" "}
          and{" "}
          <Link href="/about" className="text-orange-300 underline">
            About
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
