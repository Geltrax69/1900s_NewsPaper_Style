import type { AuctionDispatch as AuctionDispatchData } from "../data/auctionDispatches";

/** Sourced auction-result reporting appended to a car profile, set as a
 *  boxed newspaper dispatch with a result panel and source list. */
export function AuctionDispatch({ dispatch }: { dispatch: AuctionDispatchData }) {
  return (
    <section
      aria-label="Auction dispatch"
      className="border border-rule my-8 px-5 py-5 sm:px-7 sm:py-6"
    >
      <p className="kicker text-burgundy">Auction Dispatch</p>
      <h3 className="headline text-[1.7rem] leading-[1.1] text-ink mt-2 mb-2">
        {dispatch.headline}
      </h3>
      <p className="byline mb-4">{dispatch.dateline}</p>

      {dispatch.paragraphs.map((p, i) => (
        <p key={i} className="font-text text-[1rem] leading-[1.75] text-ink-soft mt-0 mb-4">
          {p}
        </p>
      ))}

      <div className="border border-rule mt-6">
        <h4 className="kicker bg-ink text-paper px-3 py-2 m-0">Result</h4>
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
        for the Gazette, not the auctioned example.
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
