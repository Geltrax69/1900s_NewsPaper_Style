import type { AuctionDispatch as AuctionDispatchData } from "../data/auctionDispatches";

/** Sourced auction-result reporting appended to a car profile, set as a
 *  boxed newspaper dispatch with a result panel and source list.
 *  A "market-watch" entry reports a different variant from the profiled
 *  car, so it renders as a distinctly labelled sidebar: double-ruled
 *  ad-box frame, "Market Watch · Different Variant" kicker, and the
 *  variant disclaimer up front, before any figures. */
export function AuctionDispatch({ dispatch }: { dispatch: AuctionDispatchData }) {
  const marketWatch = dispatch.kind === "market-watch";
  return (
    <section
      aria-label={
        marketWatch
          ? "Market watch sidebar — different variant, market context only"
          : "Auction dispatch"
      }
      className={
        marketWatch
          ? "ad-box bg-paper-deep/40 my-8 px-5 py-5 sm:px-7 sm:py-6"
          : "border border-rule my-8 px-5 py-5 sm:px-7 sm:py-6"
      }
    >
      <p className="kicker text-burgundy">
        {marketWatch ? "Market Watch · Different Variant" : "Auction Dispatch"}
      </p>
      <h3 className="headline text-[1.7rem] leading-[1.1] text-ink mt-2 mb-2">
        {dispatch.headline}
      </h3>
      <p className="byline mb-4">{dispatch.dateline}</p>

      {marketWatch && dispatch.variantNote && (
        <p className="border border-dashed border-burgundy/60 px-3 py-2 font-text italic text-[0.95rem] leading-relaxed text-ink-soft mt-0 mb-4">
          {dispatch.variantNote}
        </p>
      )}

      {dispatch.paragraphs.map((p, i) => (
        <p key={i} className="font-text text-[1rem] leading-[1.75] text-ink-soft mt-0 mb-4">
          {p}
        </p>
      ))}

      <div className="border border-rule mt-6">
        <h4 className="kicker bg-ink text-paper px-3 py-2 m-0">
          {marketWatch ? "Result — Different Variant" : "Result"}
        </h4>
        <dl className="m-0 divide-y divide-rule/30">
          {dispatch.resultBox.map((row) => (
            <div key={row.label} className="px-3 py-2 grid grid-cols-[7rem_1fr] gap-2">
              <dt className="font-label uppercase tracking-[0.12em] text-[0.65rem] text-faded pt-0.5">
                {row.label}
              </dt>
              <dd className="m-0 font-text text-[0.95rem] leading-snug">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="caption text-[0.85rem] mt-4 mb-1">
        Factual reporting from the sources below — not an endorsement or a
        valuation. The car pictured in this profile is an illustration created
        for the Gazette, not the auctioned example
        {marketWatch ? ", and not the variant sold here" : ""}.
      </p>
      <ul className="list-none m-0 p-0 space-y-1">
        {dispatch.sources.map((s) => (
          <li key={s.url} className="font-text text-[0.9rem]">
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-burgundy underline decoration-burgundy/40 underline-offset-2 hover:decoration-burgundy"
            >
              {s.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
