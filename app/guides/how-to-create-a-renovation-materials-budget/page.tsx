import type { Metadata } from "next";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Create a Renovation Materials Budget",
  description:
    "Guide to building a renovation materials budget: line items, categories, tax, contingency, labor, permits, tracking actuals and CSV export.",
  alternates: { canonical: "/guides/how-to-create-a-renovation-materials-budget" },
  openGraph: { url: "https://homecalchub.online/guides/how-to-create-a-renovation-materials-budget" },
};

export default function Page() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: "How to Create a Renovation Materials Budget" }]} />
      <article className="mt-6 glass-card rounded-3xl p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-white">How to Create a Renovation Materials Budget</h1>
        <p className="mt-4 text-white/70">
          A good budget separates materials, labor, delivery, equipment, permits and a contingency.
          It is a planning tool, not a quote, and it should be updated as real prices come in. This
          guide explains how to structure a renovation materials budget and keep it useful
          throughout the project.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Start with a scope of work</h2>
        <p className="mt-2 text-white/70">
          Before pricing anything, write down what the project includes and excludes. A clear scope
          prevents scope creep and makes it easier to compare contractor bids. Break the project
          into phases if it is large, and budget each phase separately.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">List line items</h2>
        <p className="mt-2 text-white/70">
          For each item, record a description, category, quantity, unit and unit cost. Multiply
          quantity by unit cost to get a line total. Use the quantity estimates from your
          calculators as a starting point, then refine with supplier quotes.
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Line total = Quantity × Unit cost
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Common categories</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li><strong className="text-white">Materials:</strong> lumber, concrete, flooring, paint, fasteners, fixtures.</li>
          <li><strong className="text-white">Delivery:</strong> freight, short-load fees, pump fees, lift rental.</li>
          <li><strong className="text-white">Equipment:</strong> tool rental, blade and bit replacement.</li>
          <li><strong className="text-white">Labor:</strong> contractor labor, subcontractors, day labor.</li>
          <li><strong className="text-white">Permits and fees:</strong> building permits, inspections, HOA approvals.</li>
          <li><strong className="text-white">Disposal:</strong> dumpster rental, dump fees, debris removal.</li>
          <li><strong className="text-white">Contingency:</strong> a percentage of the subtotal for surprises.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">Add tax</h2>
        <p className="mt-2 text-white/70">
          Apply sales tax to taxable items. Tax rules vary by state and by whether the buyer is a
          contractor or homeowner. Some items, such as labor, may not be taxable. Check your
          state's rules and ask suppliers how they handle tax on delivery and special orders.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Add contingency</h2>
        <p className="mt-2 text-white/70">
          Renovation projects almost always uncover something unexpected. A contingency of 10 to
          20 percent of the subtotal is common. Use the higher end for older homes, projects
          involving plumbing or electrical, or work behind walls. The contingency is not padding;
          it is a realistic allowance for unknowns.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Get real quotes</h2>
        <p className="mt-2 text-white/70">
          Calculator estimates and big-box list prices are starting points. For an accurate
          budget, get quotes from at least two suppliers and, if applicable, two contractors.
          Ask about delivery minimums, lead times and return policies. Update the budget as quotes
          come in, and note the date of each price.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Track actuals</h2>
        <p className="mt-2 text-white/70">
          As the project progresses, record actual costs next to estimates. Comparing estimate to
          actual reveals where your assumptions were off and improves future budgets. Export the
          budget to CSV and update it in a spreadsheet if you prefer, or keep it in the browser
          tool if that is where you started.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-white">Worked example</h2>
        <p className="mt-2 text-white/70">
          A small bathroom floor replacement budget, materials only:
        </p>
        <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-sm text-white/80">
          Tile (40 sq ft × $4.50) = $180.00
          <br />
          Thinset (1 bag) = $25.00
          <br />
          Grout (1 bag) = $20.00
          <br />
          Backer board = $45.00
          <br />
          Screws and spacers = $15.00
          <br />
          Subtotal = $285.00
          <br />
          Sales tax (8%) = $22.80
          <br />
          Contingency (15%) = $42.75
          <br />
          Total = $350.55
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">Common mistakes</h2>
        <ul className="mt-2 list-disc pl-5 text-white/70 space-y-1">
          <li>Confusing materials cost with total project cost.</li>
          <li>Forgetting delivery, disposal and permit fees.</li>
          <li>Using list prices instead of quoted prices.</li>
          <li>Skipping contingency on an older home.</li>
          <li>Not tracking actuals, so the same mistakes repeat.</li>
          <li>Forgetting to include tools and consumables.</li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-white">When to hire help</h2>
        <p className="mt-2 text-white/70">
          If the project involves structural changes, plumbing, electrical or permits, get
          professional quotes early. A contractor can also spot cost drivers you may have missed,
          such as subfloor repair or asbestos abatement. The budget is a planning tool; it does not
          replace a professional estimate.
        </p>

        <p className="mt-6 text-white/70">
          Use the{" "}
          <Link href="/calculators/renovation-budget" className="text-orange-300 underline">
            Renovation Budget Calculator
          </Link>{" "}
          to organize line items, apply tax and contingency, and export to CSV. All prices are
          user-entered; no market data is implied.
        </p>

        <p className="mt-4 text-xs text-white/50">
          Last reviewed: December 2026. Tax rates and prices vary by location and change over time.
        </p>
      </article>
    </div>
  );
}
