import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Measure a Fence Line for Materials",
  description:
    "Guide to measuring a fence line: total length, post spacing, corners, gates, slopes, material counts and common mistakes.",
  alternates: { canonical: "/guides/how-to-measure-a-fence" },
  openGraph: { url: "https://homecalchub.online/guides/how-to-measure-a-fence" },
};

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: "How to Measure a Fence" }]} />
      <article className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">How to Measure a Fence Line for Materials</h1>
        <p className="mt-4 text-white/70">
          Measuring a fence line is straightforward, but corners, gates, slopes and terrain all
          affect material counts. A careful measurement prevents ordering too few posts or too
          many pickets, and helps you compare quotes from suppliers and contractors on equal terms.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Confirm the property line</h2>
        <p className="mt-2 text-white/70">
          Before measuring, confirm where the fence can legally go. Check the property survey,
          local setback rules and any homeowners association guidelines. A fence even a few inches
          over the line can become an expensive problem. If you are unsure, hire a surveyor for a
          corner or line location.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Measure total length</h2>
        <p className="mt-2 text-white/70">
          Measure along the planned fence line in feet. For straight runs, a tape measure or laser
          distance measurer works well. For long runs, measure in segments and add them. Include
          every section that will have fencing, including short returns and offsets around
          obstacles.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Plan post spacing</h2>
        <p className="mt-2 text-white/70">
          Choose a maximum post spacing based on the fence type and local wind conditions. A
          common residential spacing is 8 feet for wood privacy fences, but panel fences often
          use 6 or 8 foot panels. Divide the total length by the spacing and round up to get the
          number of spans. Posts equal spans plus one for a straight run.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Spans = ceil(Total length ÷ Spacing)
          <br />
          Posts = Spans + 1
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Corners and ends</h2>
        <p className="mt-2 text-white/70">
          Every corner, end and gate needs a terminal post. Terminal posts are often larger or set
          deeper than line posts. Count them separately and do not assume they are included in the
          simple spans-plus-one formula when the fence changes direction. For a fence with corners,
          measure each straight run, calculate posts for each run, and avoid double-counting
          shared corner posts.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Gates</h2>
        <p className="mt-2 text-white/70">
          Gate openings need terminal posts on both sides and may use different post sizes. Exclude
          the gate width from picket counts, because that section is filled by the gate. Add the
          gate hardware, hinges and latch to your materials list. A 3 to 4 foot walk gate is
          standard; wider openings need double gates and extra bracing.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Slopes and terrain</h2>
        <p className="mt-2 text-white/70">
          On sloped ground, fence panels can be stepped or racked. Stepping keeps panels level
          but creates gaps at the bottom; racking follows the slope but stresses the rails. Both
          approaches can change post heights and picket counts. Measure the vertical drop along
          the run and plan for longer posts where the ground rises. Rocky or uneven soil may
          require concrete footings or a different post type.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Material counts</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li><strong className="text-white">Posts:</strong> line posts plus terminal and gate posts.</li>
          <li><strong className="text-white">Rails:</strong> typically two or three per span, depending on fence height.</li>
          <li><strong className="text-white">Pickets:</strong> total length divided by picket width plus gap, rounded up, times the number of sections if applicable.</li>
          <li><strong className="text-white">Concrete:</strong> for setting posts, usually one or two bags per post.</li>
          <li><strong className="text-white">Fasteners and hardware:</strong> screws, nails, brackets, hinges and latches.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">Worked example</h2>
        <p className="mt-2 text-white/70">
          A straight 80 ft wood privacy fence with 8 ft post spacing, 3 rails per span, 5.5 in
          wide pickets with a 0.5 in gap.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Spans = ceil(80 ÷ 8) = 10
          <br />
          Posts = 10 + 1 = 11
          <br />
          Rails = 10 × 3 = 30
          <br />
          Picket pitch = 5.5 + 0.5 = 6.0 in = 0.5 ft
          <br />
          Pickets per span = ceil(8 ÷ 0.5) = 16
          <br />
          Total pickets = 10 × 16 = 160
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Common mistakes</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Measuring property lines instead of the actual fence path.</li>
          <li>Forgetting terminal posts at corners, ends and gates.</li>
          <li>Counting gate openings as picket sections.</li>
          <li>Ignoring slope and ordering posts that are too short.</li>
          <li>Using nominal lumber widths instead of actual widths for picket math.</li>
          <li>Not adding waste for cuts, damage and color matching.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">Permits and neighbors</h2>
        <p className="mt-2 text-white/70">
          Many municipalities require permits for fences over a certain height, and some
          neighborhoods have covenants. Check local rules on height, materials, and placement
          before ordering. It is also courteous to discuss the project with adjacent neighbors,
          especially when the fence sits on or near a shared property line.
        </p>

        <p className="mt-6 text-white/70">
          Use the{" "}
          <Link href="/calculators/fence-material" className="text-orange-300 underline">
            Fence Material Calculator
          </Link>{" "}
          to enter total length, post spacing, picket dimensions and gate width, and get posts,
          rails and pickets with a breakdown.
        </p>

        <p className="mt-4 text-xs text-white/50">
          Last reviewed: December 2026. Local codes and HOA rules vary; verify requirements before
          ordering.
        </p>
      </article>
    </div>
  );
}
