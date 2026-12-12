/* The Motoring Gazette — Auction Dispatches.
   Sourced auction-result reporting appended to the matching car profile.
   Each dispatch reports a real sale of the exact variant the Gazette
   profiles; figures and provenance are taken from the cited sources.
   The one exception is the Countach market-watch sidebar: it reports a
   different variant (1989 25th Anniversary) from the profiled car
   (1974 LP400) and is labelled as such wherever it renders.
   Original drafts are preserved in drafts/ in the repository. */

export interface AuctionDispatch {
  /** Car profile id this dispatch belongs to. */
  carId: string;
  /** "dispatch" (default): exact-variant result for the profiled car.
   *  "market-watch": a different variant, market context only — must
   *  carry a variantNote and render with distinct labelling. */
  kind?: "dispatch" | "market-watch";
  /** Market-watch only: explicit different-variant disclaimer. */
  variantNote?: string;
  headline: string;
  dateline: string;
  paragraphs: string[];
  resultBox: { label: string; value: string }[];
  sources: { name: string; url: string }[];
}

export const auctionDispatches: AuctionDispatch[] = [
  {
    carId: "1959-cadillac-eldorado",
    headline: "The Gavel Falls: 1959 Eldorado Biarritz Sells for $207,200 at Hershey",
    dateline: "Auction intelligence — The Hershey Auction, 7–8 October 2026",
    paragraphs: [
      "The 1959 Cadillac Eldorado Biarritz — our Gazette's finned emblem of the American fifties — crossed the block at RM Sotheby's Hershey sale without reserve and found a new custodian at $207,200, a figure that steps past its $150,000–$200,000 pre-sale estimate.",
      "The car was the Argent Silver Metallic Biarritz we know: matching-numbers chassis, engine and body per its build record, with a black soft-top over Blue Metallic Cardiff and Florentine Grain leather. Its history reads like the car's own era of showmanship — restored in its original colours for Larry M. Tardie of Eugene, Oregon in 2001; then, in 2005, acquired by the Academy of Art University in San Francisco, where it spent nearly two decades as a museum staple, once chauffeuring Willie Mays through a San Francisco parade and standing for a time in the well-known Candy Store in Burlingame. Its present keeper has kept it in superb running order, with a Retro Sound audio system and a modern air-suspension conversion in place of the temperamental factory arrangement.",
      "The result deserves its context. One of only 1,320 Biarritzes built for 1959 — the year David Holls' tailfins reached their tallest — sold at no-reserve and beat its estimate's top edge. The standard Tri-Power 345-horsepower V-8, the power everything, the sheer theatre of the thing: the market, it seems, still believes.",
    ],
    resultBox: [
      { label: "Car", value: "1959 Cadillac Eldorado Biarritz, one of 1,320 built" },
      { label: "Sale", value: "RM Sotheby's, The Hershey Auction, 7–8 October 2026" },
      { label: "Estimate", value: "$150,000–$200,000 (offered without reserve)" },
      { label: "Result", value: "Sold, $207,200" },
      {
        label: "Colours",
        value:
          "Argent Silver Metallic, black top; Blue Metallic Cardiff and Florentine Grain leather",
      },
      {
        label: "Provenance",
        value:
          "Larry M. Tardie, Eugene OR (2001) → Academy of Art University, San Francisco (2005–c.2024)",
      },
    ],
    sources: [
      {
        name: "RM Sotheby's — 1959 Cadillac Eldorado Biarritz, The Hershey Auction 2026",
        url: "http://rmsothebys.com/auctions/hf26/lots/r0078-1959-cadillac-eldorado-biarritz/",
      },
      {
        name: "RM Sotheby's — How the Cadillac Eldorado Helped Define a Decade",
        url: "https://rmsothebys.com/stories/how-the-cadillac-eldorado-helped-define-a-decade/",
      },
    ],
  },
  {
    carId: "1955-mercedes-benz-300-sl",
    headline: "The One That Got Away: Star Gullwing Unsold at Record Zoute Sale",
    dateline:
      "Auction intelligence — The Zoute Concours Auction, 9 October 2026, Knokke-Heist, Belgium",
    paragraphs: [
      "The gavel came down all evening at Knokke-Heist — €34.6 million of it, a Belgian record — but for one of the catalogue's brightest stars, it never came down at all. Lot 133, the 1955 Mercedes-Benz 300 SL Gullwing Coupé, offered with an estimate of €1,700,000–€2,000,000, left the room unsold. The lot page says it plainly: Not Sold.",
      "This was no ordinary Gullwing, and the estimate said so. Finished in medium green with plaid seat inserts — a long way from the silver-and-red uniform most Gullwings wear — it is a matching-numbers car delivered new through the official Swiss importer. Its earliest recorded keeper was Hans Huwyler, owner of the Touring Garage in Lenzburg, whose position as a Mercedes-Benz dealer and technician let him specify rare Swiss-market equipment: the desirable 'NSL' camshafts, Rudge wheels, a dual-point distributor, and a radiator with a special shroud for cold Alpine starts. The Huwyler family kept it for nearly half a century; since 2006 it has lived with renowned 300 SL authority Ben Valkenburg, and it has the trophies to show — a multiple class winner, including at the ADAC Nürburgring Classic, with two original logbooks documenting its mileage back to 1968.",
      "The context is what makes the result sting. Broad Arrow's second Zoute Concours Auction was a triumph by every measure: more than 90 lots, bidders from 33 countries, 91 percent sold, and the highest total ever achieved by a collector car auction on Belgian soil. The room roared for the modern hypercar 'Holy Trinity' — a 2015 Ferrari LaFerrari closed the sale at €5,181,250, a record for any car sold at auction in Belgium — and records fell for the E39 BMW M5 prototype (€411,250) and a 1987 Aston Martin V8 Vantage X-Pack (€647,500). Even within the 300 SL family, the market spoke: a 1957 300 SL Roadster found a buyer at €1,041,250. But the green Gullwing, the catalogue's great original-condition prize, found none.",
      "Two days later, across town at the Bonhams Zoute Sale, a different 1955 Gullwing never even reached the rostrum — withdrawn before the sale. Two Gullwings, two Zoute auctions, two empty chairs. For a model that set a €4.4 million world record in Paris this January, October in Belgium asked an uncomfortable question: at €1.7 million and up, has the Gullwing market paused to catch its breath?",
    ],
    resultBox: [
      {
        label: "Car",
        value: "1955 Mercedes-Benz 300 SL Gullwing Coupé (W198) — matching numbers",
      },
      {
        label: "Sale",
        value:
          "Broad Arrow, The Zoute Concours Auction 2026, 9 October 2026, Knokke-Heist, Belgium",
      },
      { label: "Result", value: "Not sold (estimate €1,700,000–€2,000,000)" },
      { label: "Colours", value: "Medium green; plaid seat inserts" },
      {
        label: "Equipment",
        value:
          "'NSL' camshafts, Rudge wheels, dual-point distributor, cold-start radiator shroud",
      },
      { label: "Documents", value: "Two original logbooks (mileage documented from 1968)" },
      {
        label: "Provenance",
        value:
          "Swiss importer → Hans Huwyler / Touring Garage, Lenzburg (family, ~50 yrs) → Ben Valkenburg collection (since 2006); class winner incl. ADAC Nürburgring Classic",
      },
    ],
    sources: [
      {
        name: "Broad Arrow — 1955 Mercedes-Benz 300 SL Gullwing Coupe, The Zoute Concours Auction 2026",
        url: "https://www.broadarrowauctions.com/vehicles/zt26_r0041/1955-mercedes-benz-300-sl-gullwing-coupe",
      },
      {
        name: "Broad Arrow / GlobeNewswire — Zoute Concours sale becomes the highest grossing collector car auction in Belgian history",
        url: "https://www.globenewswire.com/news-release/2026/10/12/3378626/0/en/broad-arrow-zoute-concours-sale-becomes-the-highest-grossing-collector-car-auction-in-belgian-history.html",
      },
      {
        name: "Zwischengas — Bonhams Zoute 2026",
        url: "https://www.zwischengas.com/en/articles/various/Bonhams-The-Zoute-Sale-2026.html",
      },
    ],
  },
  {
    carId: "1970-dodge-challenger-rt",
    headline: "The Gavel Falls: Hemi Challenger Brings $187,600 at Newport",
    dateline:
      "Auction intelligence — The Audrain Auction, 2 October 2026, Newport, Rhode Island",
    paragraphs: [
      "The 1970 Dodge Challenger R/T — our Gazette's \"last thunder of the muscle era\" — has spoken at auction again. Lot 130 at Broad Arrow's inaugural Audrain sale, a Black-over-Black 426 Hemi hardtop, found a new custodian at $187,600 on the afternoon of Friday, 2 October.",
      "This was no ordinary R/T. Of the Challenger R/T hardtops built for 1970, just 287 left the factory with the top-of-the-line 426 cubic-inch Hemi V8 — 425 horsepower and a whisker under 500 lb-ft of torque, fed by twin four-barrel carburetors. This example pairs that engine with the desirable Super Track Pack, 15-inch Rallye Road wheels, power brakes, and a TorqueFlite three-speed automatic, all in factory-correct Black on Black with vinyl buckets and wood-grain trim.",
      "The documentation is what collectors dream of: original window sticker, production broadcast sheet, and a decoding report from marque authority Galen Govier. Built 5 February 1970 at Hamtramck and delivered new to Harry Miller Garage in Hudson, South Dakota, the car had its engine block replaced under warranty within months of delivery — confirmed by Govier as the correct same-year casting — and more recently received a no-expense-spared rotisserie restoration.",
      "The result deserves its context. Broad Arrow's first-ever Northeastern sale, staged at Newport's International Tennis Hall of Fame as the official auction of the Audrain Newport Concours & Motor Week, totaled $8.3 million with 88 percent of lots finding buyers — the room led by a 1914 Stutz Bearcat at $1,875,000. Among the Mopar highlights, the Challenger's stable cousin, a Plum Crazy 1970 Coronet R/T Hemi hardtop, brought $207,200. For the Challenger, the rarest of its R/T family, the gavel said: the market still believes.",
    ],
    resultBox: [
      { label: "Car", value: "1970 Dodge Challenger R/T Hardtop, 426 Hemi — one of 287 built" },
      {
        label: "Sale",
        value: "Broad Arrow, The Audrain Auction, 2 October 2026, Newport, RI",
      },
      { label: "Result", value: "Sold, $187,600" },
      { label: "Colours", value: "Black over Black; black vinyl buckets, wood-grain trim" },
      {
        label: "Options",
        value:
          "Super Track Pack, Rallye Road wheels, power brakes, TorqueFlite automatic, Music Master AM radio",
      },
      {
        label: "Documents",
        value:
          "Original window sticker, production broadcast sheet, Govier Registry entry and Decoding Report",
      },
      {
        label: "Provenance",
        value:
          "Built 5 Feb 1970, Hamtramck → Harry Miller Garage, Hudson, South Dakota → private collection",
      },
    ],
    sources: [
      {
        name: "Broad Arrow — 1970 Dodge Challenger R/T Hardtop 426 Hemi, The Audrain Auction 2026",
        url: "https://www.broadarrowauctions.com/vehicles/ad26_r0028/1970-dodge-challenger-r-t-hardtop-426-hemi",
      },
      {
        name: "Old Cars Weekly — Broad Arrow's inaugural Audrain Auction led by 1914 Stutz 4E Bearcat at $1.875 million",
        url: "https://www.oldcarsweekly.com/broad-arrow-audrain-auction-2026-results-stutz-bearcat",
      },
    ],
  },
  {
    carId: "1973-porsche-911-carrera-rs-27",
    headline: "The Gavel Falls: Tangerine Touring Brings $896,000 at Monterey",
    dateline:
      "Auction intelligence — The Monterey Auction, 15 August 2026, Monterey, California",
    paragraphs: [
      "One that slipped the Gazette's deadline: back at Monterey in August, a 1973 Porsche 911 Carrera RS 2.7 Touring — the very specification this Gazette profiles, \"the ducktail that started it all\" — crossed the block at RM Sotheby's and found a new custodian at $896,000.",
      "The car had everything the market rewards. Delivered new to Italy in June 1973, it was finished from the factory in Tangerine (code 2323) over a Black Leatherette interior with corduroy seat inserts — the sort of period-correct color that makes a ducktail photograph itself. More importantly, it was completed as part of the final batch of 100 RS 2.7s, and some of those cars received a more robust sand-cast \"Silumin\" aluminum alloy engine crankcase in place of the earlier magnesium — a changeover detail that makes these cars rarer even than the RS 2.7 Lightweights and particularly sought after by collectors who know what they're looking at. This car kept its numbers-matching engine and a correct-type gearbox, and arrived from an extensive collection of important Porsches where it had sat since 2013, fully restored and carefully maintained.",
      "The result deserves its context. Monterey's August sales are the year's heaviest auction week, and an $896,000 Touring — the \"civilized\" RS, with its full trim and comfortable seats — says the template still holds: take the 911, add power, subtract weight, let the motorsport department sign the bodywork. Fifty-three years after Paris, the ducktail still writes its own cheques.",
    ],
    resultBox: [
      { label: "Car", value: "1973 Porsche 911 Carrera RS 2.7 Touring (M472)" },
      {
        label: "Sale",
        value: "RM Sotheby's, The Monterey Auction 2026, 15 August 2026, Monterey, CA",
      },
      { label: "Result", value: "Sold, $896,000 (Lot 321)" },
      {
        label: "Colours",
        value: "Tangerine (code 2323) over Black Leatherette with corduroy inserts",
      },
      {
        label: "Provenance",
        value:
          "Delivered new to Italy, June 1973; consignor-owned since 2013; extensive Porsche collection",
      },
      {
        label: "Rarity note",
        value:
          "Final batch of 100 cars; sand-cast \"Silumin\" aluminum crankcase — rarer than the Lightweights",
      },
      {
        label: "Mechanicals",
        value: "Numbers-matching 2.7 L flat-six, correct-type gearbox, fully restored",
      },
    ],
    sources: [
      {
        name: "RM Sotheby's — 1973 Porsche 911 Carrera RS 2.7 Touring, The Monterey Auction 2026",
        url: "http://rmsothebys.com/auctions/mo26/lots/r0060-1973-porsche-911-carrera-rs-27-touring/",
      },
      {
        name: "CLASSIC.COM — 1973 Porsche 911 Carrera RS Touring (M472) sold at RM Sotheby's Monterey (2026)",
        url: "https://www.classic.com/a/rm-sothebys-monterey-2026-bnw52yp/lots/1973-porsche-911-carrera-rs-touring-m472-45RmzZn",
      },
      {
        name: "ConceptCarz — 1973 Porsche 911 RS Carrera auction history",
        url: "https://www.conceptcarz.com/profile/400,9921/1973-porsche-911-rs-carrera.aspx",
      },
    ],
  },
  {
    carId: "1974-lamborghini-countach-lp400",
    kind: "market-watch",
    variantNote:
      "Different variant — market context only. This sidebar covers the 1989 Countach 25th Anniversary, the late, winged Anniversary car. It is not the 1974 Countach LP400 profiled above, and the result below is not a result for the LP400.",
    headline: "Market Watch: Zoute Anniversary Countach Brings €517,500",
    dateline:
      "Auction intelligence — Bonhams Zoute Grand Prix Sale, 11 October 2026, Knokke-Heist, Belgium",
    paragraphs: [
      "Not the Gazette's Countach — but worth noting. At Bonhams' Zoute sale, a 1989 Lamborghini Countach 25th Anniversary from the Keller Brothers Collection sold for €517,500. Rosso Siviglia over Beige leather, one of 657 built, delivered new in Italy — a late, winged car from the far end of the Countach's sixteen-year run, and the room still paid half a million euros for it.",
      "The sale context is strong. Bonhams' Zoute auction — its 14th year with the Zoute Grand Prix — took €10.2 million across 53 of 72 lots (76% sell-through), with over 800 registered bidders from 36 countries. The Keller Brothers Collection itself, twelve predominantly Italian sports and supercars offered at no reserve, sold out completely for a combined €3,593,750, led by a 1970 Lamborghini Miura P400 S at €1,725,000. Also in the mix: a 1961 Mercedes-Benz 300 SL Roadster at €1.265 million and a 1979 BMW M1 at €437,000. The one that got away: a 1965 AC Cobra 289, estimated €700,000–900,000, went unsold.",
      "For the Gazette's purposes: the LP400 remains a different proposition — around 150 built, wingless, the Gandini original — but the Anniversary result is a useful data point that the Countach bloodline still commands serious money at the big European sales.",
    ],
    resultBox: [
      {
        label: "Car",
        value:
          "1989 Lamborghini Countach 25th Anniversary, one of 657 built — not the 1974 LP400 profiled above",
      },
      {
        label: "Sale",
        value:
          "Bonhams Zoute Grand Prix Sale, 11 October 2026, Knokke-Heist, Belgium",
      },
      { label: "Result", value: "Sold, €517,500" },
      { label: "Colours", value: "Rosso Siviglia over Beige leather" },
      {
        label: "Provenance",
        value: "Keller Brothers Collection; delivered new in Italy",
      },
      {
        label: "Sale context",
        value:
          "€10.2 million across 53 of 72 lots (76% sell-through); Keller Brothers Collection sold out for €3,593,750",
      },
    ],
    sources: [
      {
        name: "Motorious — Bonhams' Zoute Sale Brings in €10.2 Million",
        url: "https://www.motorious.com/articles/auction/bonhams-zoute-sale-2026-results-lamborghini-miura-keller-brothers-collection/",
      },
      {
        name: "Old Cars Weekly — Bonhams saw €10.2m ($11.4m) in sales at their Zoute sale",
        url: "https://www.oldcarsweekly.com/bonhams-zoute-grand-prix-sale-2026-auction-results",
      },
      {
        name: "moto-match — The Quick Spin",
        url: "https://www.moto-match.com/the-quick-spin-10/",
      },
    ],
  },
];

export function getAuctionDispatch(carId: string): AuctionDispatch | undefined {
  return auctionDispatches.find((d) => d.carId === carId);
}
