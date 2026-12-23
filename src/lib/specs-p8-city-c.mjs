// Phase 8 city pages (North Vancouver, Chilliwack). Same shape as specs-p4-city-other.mjs.
const common = ["/mortgage-rates-bc/", "/first-time-home-buyer-bc/", "/mortgage-renewal-bc/", "/self-employed-mortgage-bc/", "/mortgage-calculators/", "/mortgage-aftercare-program/", "/contact/"];
export default {
  "/mortgage-broker-north-vancouver/": {
    title: "Mortgage Broker in North Vancouver, BC | North Shore",
    meta: "North Vancouver mortgage broker service from Joshua Resvick (Xeva Mortgage LLP): condos, suites, homes over $1.5M and equity moves on the North Shore.",
    links: [...common, "/mortgage-broker-vancouver/", "/mortgage-broker-burnaby/"]
  },
  "/mortgage-broker-chilliwack/": {
    title: "Mortgage Broker in Chilliwack, BC | Sardis & Vedder",
    meta: "Mortgage broker serving Chilliwack, BC: Joshua Resvick (Xeva Mortgage LLP) helps with acreages, suites, Cultus Lake leases and Lower Mainland moves.",
    links: [...common, "/mortgage-broker-abbotsford/", "/mortgage-broker-langley/"]
  }
};
