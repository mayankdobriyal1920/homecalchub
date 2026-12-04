import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Estimate Deck Board Quantities",
  description:
    "Guide to estimating deck boards and joists: deck dimensions, board pitch, gaps, linear footage, waste, framing counts and common mistakes.",
  alternates: { canonical: "/guides/how-to-estimate-deck-board-quantities" },
  openGraph: { url: "https://homecalchub.online/guides/how-to-estimate-deck-board-quantities" },
};

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: "How to Estimate Deck Board Quantities" }]} />
      <article className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">How to Estimate Deck Board Quantities</h1>
        <p className="mt-4 text-white/70">
          Deck boards are sold by the linear foot or by the board. The count depends on board
          width, gap, deck dimensions and orientation. This guide explains the math behind board
          counts and joist counts, and the assumptions that can throw the estimate off.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Confirm deck dimensions</h2>
        <p className="mt-2 text-white/70">
          Measure the deck in the direction the boards will run and perpendicular to it. Note any
          cutouts, stairs, planters or built-in seating that reduce the floored area. For
          multi-level or irregular decks, break the deck into rectangles and calculate each
          separately.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Board orientation</h2>
        <p className="mt-2 text-white/70">
          Most residential decks run boards perpendicular to the house, parallel to each other.
          The board direction determines which dimension is divided by the pitch and which is
          multiplied for linear footage. Decide on the orientation before measuring, because it
          changes the math.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Board pitch</h2>
        <p className="mt-2 text-white/70">
          Pitch is the center-to-center spacing of boards, equal to board face width plus gap.
          Divide the deck width perpendicular to the boards by the pitch to get the number of rows.
          Round up, because a partial row still needs a full board.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Pitch = Board width + Gap
          <br />
          Rows = ceil(Deck width ÷ Pitch)
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Total linear footage</h2>
        <p className="mt-2 text-white/70">
          Multiply the number of rows by the deck length in the board direction. That gives the
          total linear footage of decking. If boards come in fixed lengths, divide by the board
          length and round up to get the number of boards, adding waste for offcuts.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Linear feet = Rows × Deck length
          <br />
          Boards = ceil(Linear feet ÷ Board length)
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Gaps and drainage</h2>
        <p className="mt-2 text-white/70">
          Gaps between boards allow water to drain and wood to expand. A typical gap is 1/8 to
          1/4 inch. Composite decking may require specific gaps per the manufacturer. Too small a
          gap traps water and debris; too large a gap is uncomfortable underfoot and can catch
          heels.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Joists</h2>
        <p className="mt-2 text-white/70">
          Joists run perpendicular to the boards. Count equals deck length in the joist direction
          divided by joist spacing, plus one, rounded up. Joist spacing is commonly 12 or 16
          inches on center, depending on board span ratings and local code. Rim joists and blocking
          are additional framing members not captured by this simple count.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Joists = ceil(Deck length ÷ Joist spacing) + 1
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Waste and offcuts</h2>
        <p className="mt-2 text-white/70">
          Add 10 percent or more for waste, depending on layout complexity. Staggered joints,
          diagonal layouts and picture framing increase waste. Offcuts from the ends of boards can
          sometimes be reused at the start of the next row, but do not count on it for the initial
          order.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Fasteners and hardware</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Screws or hidden fasteners: roughly 350 to 400 per 100 square feet, depending on spacing.</li>
          <li>Joist hangers, post bases and brackets as required by the framing plan.</li>
          <li>Flashing tape for joist tops in wet climates.</li>
          <li>Stair stringers, treads and risers if the deck has stairs.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">Worked example</h2>
        <p className="mt-2 text-white/70">
          A 12 ft by 16 ft deck with 5.5 in wide boards, 0.25 in gap, 8 ft board lengths, and
          16 in joist spacing.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Pitch = 5.5 + 0.25 = 5.75 in = 0.479 ft
          <br />
          Rows = ceil(12 ÷ 0.479) = 26 rows
          <br />
          Linear feet = 26 × 16 = 416 ft
          <br />
          With 10% waste = 416 × 1.10 = 457.6 ft
          <br />
          Boards = ceil(457.6 ÷ 8) = 58 boards
          <br />
          Joists = ceil(16 ÷ 1.333) + 1 = 13 joists
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Common mistakes</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Using nominal board width instead of actual width.</li>
          <li>Forgetting the gap in the pitch calculation.</li>
          <li>Not rounding rows up, leaving a partial row uncovered.</li>
          <li>Underestimating waste for diagonal or picture-frame layouts.</li>
          <li>Ignoring joist spacing requirements for the chosen decking product.</li>
          <li>Forgetting stairs, railings and skirting in the materials list.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">This is not structural design</h2>
        <p className="mt-2 text-white/70">
          This guide and the linked calculator estimate materials only. They do not design the
          deck structure, specify footing sizes, or verify compliance with local building codes.
          For structural design, permits and inspections, consult a qualified contractor or
          engineer. Many jurisdictions require permits for decks above a certain height or size.
        </p>

        <p className="mt-6 text-white/70">
          Use the{" "}
          <Link href="/calculators/deck-material" className="text-orange-300 underline">
            Deck Material Calculator
          </Link>{" "}
          to enter deck dimensions, board size, gap, joist spacing and waste, and get board and
          joist counts with a breakdown.
        </p>

        <p className="mt-4 text-xs text-white/50">
          Last reviewed: December 2026. Follow the decking manufacturer's installation guide and
          local code.
        </p>
      </article>
    </div>
  );
}
