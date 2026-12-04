import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Measure a Room for Flooring",
  description:
    "Detailed guide to measuring a room for flooring: length, width, alcoves, closets, unit conversion, net vs gross area and waste allowances for straight, diagonal and patterned layouts.",
  alternates: { canonical: "/guides/how-to-measure-a-room" },
  openGraph: { url: "https://homecalchub.online/guides/how-to-measure-a-room" },
};

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: "How to Measure a Room" }]} />
      <article className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">How to Measure a Room for Flooring</h1>
        <p className="mt-4 text-white/70">
          Accurate measurements are the foundation of a good flooring estimate. Material is
          usually sold by the square foot or by the box, and both over-ordering and under-ordering
          cost money. This guide covers measuring simple and irregular rooms, handling alcoves
          and closets, converting units, and choosing a realistic waste allowance.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Tools you will need</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>A tape measure at least as long as the longest wall.</li>
          <li>A notepad, or a phone with a sketching app.</li>
          <li>A calculator, or the flooring calculator linked at the end of this guide.</li>
          <li>A helper for long measurements if the room is large.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">Step 1: Sketch the room</h2>
        <p className="mt-2 text-white/70">
          Draw a rough floor plan before measuring. Label each wall, doorway, alcove, closet and
          bump-out. A sketch makes it much easier to catch missed areas and to split an irregular
          room into rectangles later. Note which direction the flooring will run, because that
          affects how you think about plank lengths and waste.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Step 2: Measure length and width</h2>
        <p className="mt-2 text-white/70">
          Measure each room at its longest and widest points, in feet and inches. For a simple
          rectangle, area equals length times width. Measure in two places if the room is not
          perfectly square; walls in older homes often bow or angle slightly. Use the larger
          measurement when the two differ, so you do not come up short.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Area (ft²) = Length (ft) × Width (ft)
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Step 3: Convert inches to feet</h2>
        <p className="mt-2 text-white/70">
          If your tape measure gives 12 feet 6 inches, convert to decimal feet before multiplying:
          12 + 6/12 = 12.5 feet. Alternatively, convert everything to inches, multiply, then
          divide by 144 to get square feet. Either approach works; pick one and use it consistently
          to avoid mixing units.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Step 4: Handle alcoves, closets and bump-outs</h2>
        <p className="mt-2 text-white/70">
          Measure each alcove, closet or bump-out as its own rectangle and add its area to the
          total. Do not subtract doorways: the door opening still consumes material in cuts,
          transitions and waste. For a room with an alcove, the total area is the main rectangle
          plus the alcove rectangle.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Step 5: Split irregular rooms</h2>
        <p className="mt-2 text-white/70">
          For L-shaped, T-shaped or angled rooms, divide the floor plan into rectangles that
          overlap as little as possible. Calculate the area of each rectangle and sum them. Check
          your rectangles against the sketch to make sure every part of the room is covered once.
          Avoid double-counting overlapping regions.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Net area vs. gross area</h2>
        <p className="mt-2 text-white/70">
          Gross area is the full floor area including everything. Net area subtracts fixtures that
          will not be floored, such as permanent cabinets or a fireplace hearth. For most
          residential flooring projects, ordering against gross area plus waste is safer than
          trying to net out every fixture, because cuts around fixtures still consume material.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Waste allowances by layout</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li><strong className="text-white">Straight lay, simple room:</strong> 5 to 8 percent.</li>
          <li><strong className="text-white">Multiple rooms or hallways:</strong> 8 to 10 percent.</li>
          <li><strong className="text-white">Diagonal or herringbone:</strong> 12 to 15 percent.</li>
          <li><strong className="text-white">Patterned or mixed-width:</strong> 15 percent or more.</li>
          <li><strong className="text-white">Plank flooring with long boards:</strong> add extra for end cuts.</li>
        </ul>
        <p className="mt-3 text-white/70">
          Waste is not just offcuts. It includes damaged boards, color variation culling, and the
          short pieces that cannot be reused. Always round up to whole boxes when the supplier sells
          by the box.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Worked example</h2>
        <p className="mt-2 text-white/70">
          A living room measures 14 ft 3 in by 11 ft 9 in, with a 3 ft by 4 ft alcove. The flooring
          is a straight-lay plank product sold in boxes of 20 sq ft.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Main area = 14.25 × 11.75 = 167.44 ft²
          <br />
          Alcove = 3 × 4 = 12.00 ft²
          <br />
          Total = 179.44 ft²
          <br />
          With 8% waste = 179.44 × 1.08 = 193.80 ft²
          <br />
          Boxes = ceil(193.80 / 20) = 10 boxes (200 ft²)
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Common mistakes</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Measuring only one wall and assuming the room is square.</li>
          <li>Forgetting closets and alcoves.</li>
          <li>Subtracting doorways, which still consume material in cuts.</li>
          <li>Using inches and feet interchangeably in the same multiplication.</li>
          <li>Choosing too little waste for a diagonal or patterned layout.</li>
          <li>Not rounding up to whole boxes.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">When to call a professional</h2>
        <p className="mt-2 text-white/70">
          If the subfloor is uneven, if there is moisture, or if the layout involves complex
          transitions between rooms, a professional measurement and installation may save more than
          it costs. This guide and the linked calculators are planning tools, not installation
          instructions.
        </p>

        <p className="mt-6 text-white/70">
          Use the{" "}
          <Link href="/calculators/flooring" className="text-orange-300 underline">
            Flooring Calculator
          </Link>{" "}
          for multi-room totals and box counts, and the{" "}
          <Link href="/calculators/square-footage" className="text-orange-300 underline">
            Square Footage Calculator
          </Link>{" "}
          for the underlying area math.
        </p>

        <p className="mt-4 text-xs text-white/50">
          Last reviewed: December 2026. Waste percentages are planning assumptions; follow the
          flooring manufacturer's installation guide.
        </p>
      </article>
    </div>
  );
}
