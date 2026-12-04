import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How Roof Pitch Affects Roof Area",
  description:
    "Guide to roof pitch and roof area: pitch notation, slope factor, multiple planes, overhangs, valleys, hips and material estimation.",
  alternates: { canonical: "/guides/how-roof-pitch-affects-roof-area" },
  openGraph: { url: "https://homecalchub.online/guides/how-roof-pitch-affects-roof-area" },
};

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: "How Roof Pitch Affects Roof Area" }]} />
      <article className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">How Roof Pitch Affects Roof Area</h1>
        <p className="mt-4 text-white/70">
          A pitched roof has more surface area than its horizontal footprint. The steeper the pitch,
          the larger the multiplier. Understanding this relationship is essential for estimating
          roofing materials, because ordering by footprint alone leaves you short.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">What pitch means</h2>
        <p className="mt-2 text-white/70">
          Roof pitch is expressed as rise over run, usually in inches per 12 inches of horizontal
          distance. A 6/12 roof rises 6 inches for every 12 inches of horizontal run. A 4/12 roof is
          relatively shallow; a 12/12 roof is a 45 degree slope. Pitch can also be expressed as an
          angle or a percentage, but rise-over-run is the most common in US residential
          construction.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Slope factor</h2>
        <p className="mt-2 text-white/70">
          The slope factor converts a horizontal area into the actual sloped surface area. It comes
          from the Pythagorean theorem: the sloped length of the roof is the hypotenuse of a right
          triangle with horizontal run and vertical rise.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Slope factor = sqrt(1 + (rise / 12)²)
          <br />
          Sloped area = Horizontal area × Slope factor
        </div>
        <p className="mt-2 text-white/70">
          For a 6/12 roof the factor is about 1.118, so a 1,000 sq ft footprint becomes roughly
          1,118 sq ft of roof surface. For a 12/12 roof the factor is about 1.414, so the same
          footprint becomes 1,414 sq ft.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Common pitches and factors</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>3/12: factor about 1.031</li>
          <li>4/12: factor about 1.054</li>
          <li>6/12: factor about 1.118</li>
          <li>8/12: factor about 1.202</li>
          <li>10/12: factor about 1.302</li>
          <li>12/12: factor about 1.414</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">Multiple planes</h2>
        <p className="mt-2 text-white/70">
          Complex roofs have multiple planes with different pitches. Calculate each plane
          separately and sum the areas. A simple gable roof has two planes; a hip roof has four;
          dormers, valleys and intersecting roofs add more. Never apply a single slope factor to
          the whole footprint of a complex roof.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Overhangs and eaves</h2>
        <p className="mt-2 text-white/70">
          The roof surface usually extends beyond the walls to form eaves and rakes. Include the
          overhang in the horizontal footprint before applying the slope factor. A 1 ft overhang on
          all sides of a 30 ft by 40 ft house adds significantly to the total area.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Valleys, hips and waste</h2>
        <p className="mt-2 text-white/70">
          Valleys and hips require additional cuts and generate more waste. Complex roofs with
          many valleys, hips and dormers can waste 15 to 20 percent of material, compared to 10
          percent for a simple gable. Apply a waste allowance on top of the sloped area when
          ordering shingles, underlayment and flashing.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">From area to material</h2>
        <p className="mt-2 text-white/70">
          Roofing materials are sold by the square, where one square equals 100 square feet. Divide
          the sloped area, including waste, by 100 to get squares. Shingles are typically
          packaged in bundles, with three bundles per square for standard three-tab shingles.
          Underlayment, ice and water shield, drip edge and flashing are estimated by linear foot
          or by the roll.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Squares = (Sloped area × (1 + Waste%)) ÷ 100
          <br />
          Bundles = Squares × 3 (typical, varies by product)
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Worked example</h2>
        <p className="mt-2 text-white/70">
          A 30 ft by 40 ft house with a 6/12 gable roof and 1 ft overhangs on all sides, with 10%
          waste.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Footprint with overhang = 32 × 42 = 1,344 ft²
          <br />
          Slope factor (6/12) = 1.118
          <br />
          Sloped area = 1,344 × 1.118 = 1,502.6 ft²
          <br />
          With 10% waste = 1,502.6 × 1.10 = 1,652.9 ft²
          <br />
          Squares = 1,652.9 ÷ 100 = 16.5 squares
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Common mistakes</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Using the footprint area instead of the sloped area.</li>
          <li>Applying one slope factor to a roof with multiple pitches.</li>
          <li>Forgetting overhangs in the footprint.</li>
          <li>Ignoring valleys, hips and dormers when estimating waste.</li>
          <li>Confusing rise-over-run with degrees.</li>
          <li>Ordering shingles without accounting for starter strips and ridge caps.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">Safety and professional scope</h2>
        <p className="mt-2 text-white/70">
          This guide and the linked calculator are planning estimators. They do not inspect the
          roof, specify materials, or verify compliance with building codes. Roofing work is
          dangerous and should be performed by qualified professionals. Always have a licensed
          roofer inspect the roof before committing to a material order, especially for older
          roofs or roofs with known leaks.
        </p>

        <p className="mt-6 text-white/70">
          Use the{" "}
          <Link href="/calculators/roof-area-pitch" className="text-orange-300 underline">
            Roof Area &amp; Pitch Calculator
          </Link>{" "}
          to enter footprint dimensions, pitch and overhang, and get the sloped area with a
          breakdown.
        </p>

        <p className="mt-4 text-xs text-white/50">
          Last reviewed: December 2026. Formulas are standard geometry; verify on-site measurements
          and code requirements.
        </p>
      </article>
    </div>
  );
}
