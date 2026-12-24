// Phase 8 city pages (White Rock, Delta). Same shape as specs-p4-city-other.mjs.
const common = ["/mortgage-rates-bc/", "/first-time-home-buyer-bc/", "/mortgage-renewal-bc/", "/self-employed-mortgage-bc/", "/mortgage-calculators/", "/mortgage-aftercare-program/", "/contact/"];
export default {
  "/mortgage-broker-white-rock/": {
    title: "White Rock & South Surrey Mortgage Broker | Resvick",
    meta: "Mortgage broker for White Rock and South Surrey: Joshua Resvick, Xeva Mortgage LLP. Downsizing, condos, retirement income and renewals. South Surrey office.",
    links: [...common, "/mortgage-broker-surrey/", "/mortgage-broker-langley/"]
  },
  "/mortgage-broker-delta/": {
    title: "Mortgage Broker Delta, BC | Ladner, Tsawwassen, North Delta",
    meta: "Delta mortgage broker for North Delta and South Delta (Ladner, Tsawwassen): first-time buyers, suites, farmland, leasehold, private and construction.",
    links: [...common, "/mortgage-broker-surrey/", "/mortgage-broker-richmond/"]
  }
};
