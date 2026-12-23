import { SITE, ratesStrip, cta, callout, businessSchema } from "../lib/site.mjs";
import { short } from "../lib/short.mjs";
import { censusTable } from "../lib/city-census.mjs";
import { nearbyCallout } from "../lib/nearby.mjs";
import { cityFacts } from "../lib/city-facts.mjs";

const schema = { ...businessSchema(), "@id": SITE.origin + "/mortgage-broker-port-moody/#service", url: SITE.origin + "/mortgage-broker-port-moody/", areaServed: [{ "@type": "City", name: "Port Moody", containedInPlace: { "@type": "AdministrativeArea", name: "British Columbia" } }] };

const body = `
${short({
  answer: "I help Port Moody buyers and owners by phone and video from my Surrey office. Most Port Moody homes are strata condos and townhomes near the water and SkyTrain, with detached houses up the hill. Strata documents and price level decide how the file is built.",
  who: "Port Moody condo and townhome buyers, move-up buyers heading for a detached house, owners with a suite, and renewers.",
  next: "Book a 15-minute call and tell me whether you are looking at a strata home or a house."
})}
<p>Port Moody is at the east end of Burrard Inlet. Burnaby is to the west, Coquitlam to the east and south, and the small villages of Belcarra and Anmore lie to the northwest and north. Mountains rise to the north, and the highest point in the city is 712 metres (Wikipedia, Port Moody, read October 2026).</p>
<p>I'm Joshua Resvick, a mortgage broker licensed through Xeva Mortgage LLP, and a former underwriter. I spent five years assessing files for a lender, then ten years as a broker, with more than 1,000 mortgages funded. I serve Port Moody from my Surrey office. There is no office in the city, and you work with me directly.</p>

${ratesStrip()}

<h2>Two kinds of Port Moody home</h2>
<p>Most of the housing falls into two groups, and a lender reads them differently.</p>
<h3>Strata homes near the water and the station</h3>
<p>Areas such as Newport Village, Suter Brook and Moody Centre have condominium and townhouse buildings. The SkyTrain Millennium Line serves Moody Centre station. The West Coast Express stops there too (TransLink, West Coast Express, read October 2026).</p>
<p>For these homes, the building matters as much as you do. The lender reviews your income and credit, and it also reviews the strata corporation. That can slow a file down, so start the paperwork early.</p>
<h3>Detached homes on the hill</h3>
<p>Neighbourhoods such as Heritage Mountain and College Park have more single-family houses. These are often move-up purchases, where buyers sell a condo and carry the equity into a larger home. Those files raise questions about the order of events. Do you sell first, buy first, or need a bridge? The <a href="/bridge-financing/">bridge financing page</a> explains the choices.</p>

<h2>Incomes in Port Moody</h2>
<p>Port Moody's median household income was $115,000 for 2020, one of the highest of the cities I cover. About 16.2 percent of workers were self-employed. Professional services led the industries, followed by health care and retail. (Statistics Canada, 2021 Census Profile, read October 2026). Higher household incomes can still run into the insured limit on a home price. A down payment of less than 20 percent is only allowed under a set price cap. I can show you where your numbers land before you start looking.</p>
${censusTable("port-moody")}

<h2>Buying a strata home: what the lender wants to read</h2>
<p>When you buy a condo or townhouse in BC, the seller's strata provides a package of documents. Lenders commonly ask to see parts of it before they fund.</p>
<ul>
<li><strong>Minutes</strong> from recent council and general meetings, which show disputes, repairs or planned work.</li>
<li><strong>The budget and contingency reserve fund</strong>, which show whether the building is saving for big repairs.</li>
<li><strong>Any special levy</strong>, past or proposed. A large levy can change what you can afford.</li>
<li><strong>The Form B Information Certificate</strong>, which summarizes the strata's finances, rules and insurance.</li>
</ul>
<p>Each lender sets its own comfort level. A building with a major repair coming can be harder to finance with some lenders than others. The <a href="/condo-and-townhouse-mortgages/">condo and townhouse mortgage page</a> goes through the details. I can look at the package alongside your offer so that the financing condition is realistic.</p>

<h2>Moody Centre and the presale question</h2>
<p>New construction is planned near the station. The Province's page on the Moody Centre transit-oriented development describes a proposal to redevelop a two-acre parcel near the station into hundreds of rental units. It says the master-planned area around the station would bring more than 3,000 new homes. It gives no construction timeline (BC Government, Moody Centre TOD, last updated July 17, 2026, read October 2026). So treat it as a plan, not a promise.</p>
<p>The City also has a new Official Community Plan. Council adopted Port Moody 2050, Bylaw No. 3522, on April 28, 2026, and it replaces the 2014 plan. Its neighbourhood plan areas include Moody Centre Station, Moody Centre, Seaview, Inlet Centre and the Oceanfront District (City of Port Moody, Official Community Plan, read October 2026). If you read an older article that cites the 2014 plan, check whether it still applies.</p>
<p>If you buy a presale in Port Moody, the mortgage comes after you sign, often a year or more later. Rates and rules can change in between. The <a href="/presale-mortgages-bc/">presale mortgage page</a> covers rate holds and what happens at completion. The appraisal at completion can also come in low, which the <a href="/guides/what-happens-if-the-appraisal-comes-in-low/">guide on low appraisals</a> explains.</p>

<h2>Larger purchase prices and the insured limit</h2>
<p>Some Port Moody homes sell near the top of what an insured mortgage allows. The rule to know is the line at $1,500,000. Under it, the minimum down payment is 5 percent of the first $500,000 plus 10 percent of the rest. On $1,200,000 that comes to $95,000. At $1,500,000 or more, the minimum is 20 percent.</p>
<p>The same line affects the amortization you can use. The <a href="/guides/thirty-year-amortization-and-the-1-5-million-cap/">guide on 30-year amortization and the $1.5 million cap</a> explains who qualifies for the longer schedule. The <a href="/down-payment-guide-bc/">down payment guide</a> works out the number for any price.</p>

<h2>Suites in Port Moody</h2>
<p>The City of Port Moody allows one secondary suite in a single detached home. Its guide limits a suite to 90 square metres and 40 percent of the building's floor space. A suite cannot be stratified. A building permit is required. The suite needs one extra off-street parking space and fire separation from the main home. The City adds a utility fee for the extra water and sewer use. Renting the suite needs a home-based business licence (City of Port Moody, A Guide to Secondary Suites, read October 2026). The City's suite page also says suites are allowed in the duplex zone.</p>
<p>A permitted suite lets many lenders count part of the rent. The <a href="/how-much-suite-income-will-a-lender-count/">suite income page</a> shows how the offset and add-back methods work.</p>

<h2>Self-employed, refinance, private and construction mortgages in Port Moody</h2>
<p>Most Port Moody files are strata condos and townhomes near the water, with detached houses up the hill. These come up right after.</p>
<h3>Self-employed mortgages in Port Moody</h3>
<p>About 16.2 percent of Port Moody workers were self-employed in the 2021 Census. A lender reads your last two years of tax returns, after write-offs, not your revenue. If those write-offs have pulled your declared income down, a few lenders offer other routes at a higher cost. Incorporated owners may also be asked for the company's financial statements. The <a href="/self-employed-mortgage-bc/">self-employed hub</a> explains each route.</p>
<h3>Refinancing a Port Moody home</h3>
<p>A refinance can fund a suite or a laneway home, clear debt, or release equity for a move from a condo to a house on the hill. You can typically borrow up to 80 percent of what the home is worth. Inside a term, start with the penalty, then the rate. The <a href="/refinance-mortgage-bc/">refinancing guide</a> walks through it, and the <a href="/home-equity-estimator/">home equity estimator</a> shows roughly how much room you have.</p>
<h3>Private mortgages in Port Moody</h3>
<p>Private lending in Port Moody usually comes up in three cases. A presale completes before the old home sells, debts need clearing while credit recovers, or income is too new to document. It's short and costs more, and the plan back to a regular lender matters as much as the rate. The BCFSA Form 1A lists any fee before you agree. More on how they work: <a href="/private-mortgage-lending-bc/">private mortgages in BC</a>.</p>
<h3>Building a laneway or coach house in Port Moody</h3>
<p>Port Moody lots of 280 to 4,050 square metres can have up to four units, and laneway or coach houses are allowed. A single detached home can have one secondary suite, and renting it needs a home-based business licence. Builds are funded in stages, and the lender inspects before each draw. For a whole build, read the <a href="/construction-and-self-build-mortgages-bc/">self-build guide</a>. For one unit, the <a href="/secondary-suite-refinance/">suite refinance program</a> may fit.</p>

<h2>What I do for Port Moody clients</h2>
<ol>
<li><strong>Reads the building first.</strong> If you are buying a strata home, I look at the strata package with your pre-approval in mind.</li>
<li><strong>Compares lenders on paper.</strong> The <a href="/lender-comparison-report/">Lender Comparison Report</a> shows rate, term, penalty method and prepayment terms for each lender I would use.</li>
<li><strong>Coordinates the closing.</strong> Your REALTOR®, lawyer and appraiser get what they need from me, and you upload documents through a secure link.</li>
<li><strong>Looks ahead to renewal.</strong> <a href="/mortgage-aftercare-program/">Resvick Aftercare</a> means a yearly check-in and a call about six months before your term ends.</li>
</ol>

${callout("The cost to you", "<p>On most Port Moody purchases and renewals, the lender pays me and you pay nothing for the service. A few files, such as those with unusual income or a building that mainstream lenders avoid, may need a B or private lender. Any fee to you must then appear in writing on BCFSA's Form 1A before you commit.</p>")}

<h2>Buying, renewing and refinancing in Port Moody</h2>
<p><strong>First-time buyers</strong> in Port Moody should look at each program on its own test. The transfer tax exemption, the First Home Savings Account, the Home Buyers' Plan and the GST rebate on new homes do not share one definition. The <a href="/first-time-home-buyer-bc/">first-time buyer guide</a> sorts them out.</p>
<p><strong>Homeowners with a term ending soon</strong> have time to compare. The <a href="/mortgage-renewal-bc/">renewal guide</a> explains the timeline, and the <a href="/mortgage-calculators/">mortgage calculators</a> include a renewal scenario for your own balance and term.</p>
<p><strong>Self-employed buyers</strong> need a lender that reads business income well. The <a href="/self-employed-mortgage-bc/">self-employed mortgage hub</a> explains how lenders read business income. For how a rate is set, see the <a href="/mortgage-rates-bc/">BC mortgage rates hub</a>.</p>

<h2>Neighbouring cities</h2>
<p>Many Port Moody buyers also look in <a href="/mortgage-broker-coquitlam/">Coquitlam</a>, where the housing mix differs. Others look at <a href="/mortgage-broker-burnaby/">Burnaby</a>, just to the west. I serve all three the same way. The <a href="/contact/">contact page</a> has the phone number and email for a first call.</p>


${cityFacts("port-moody")}
${nearbyCallout("port-moody", callout)}

${cta({ title: "Talk to a broker who serves Port Moody", text: "Book a 15-minute call. Tell me which building or street you are looking at. You will leave knowing what a lender will check and what to gather." })}
`;

export default {
  slug: "/mortgage-broker-port-moody/",
  h1: "Mortgage broker serving Port Moody, BC",
  lede: "I'm Joshua Resvick, with Xeva Mortgage LLP, and I help Port Moody buyers and owners from my Surrey office by phone and video. Strata homes, presales, larger purchase prices and suites, read the way an underwriter reads them.",
  crumbs: [["Home", "/"], ["Serving Port Moody", "/mortgage-broker-port-moody/"]],
  nav: "/about-joshua-resvick/",
  body,
  schema: [schema],
  faqs: [
    { q: "What does a lender check when I buy a Port Moody condo?", a: "Besides your income and credit, many lenders review parts of the strata package: minutes, the budget, the contingency reserve fund, any special levy and the Form B. A building facing a large repair can be harder to finance with some lenders. I review the package with your offer so the financing condition is realistic." },
    { q: "Can I use a 30-year amortization on a Port Moody home?", a: "Possibly. A 30-year amortization on an insured mortgage is open to first-time buyers and buyers of new builds, and insured mortgages apply only to prices under $1,500,000. Uninsured mortgages have different rules, and lenders vary. I'll check which schedule your purchase and lender allow." },
    { q: "How does a presale mortgage work if I buy near Moody Centre?", a: "You sign the contract now, but the mortgage is funded at completion, often a year or more later. Some lenders hold a rate for a limited time, and others approve closer to completion at the rate of that day. Your income and the appraisal are checked again at the end." },
    { q: "Can I rent out a suite in a Port Moody house?", a: "Port Moody allows one suite in a single detached home. It needs a building permit, an extra parking space and a home-based business licence to rent out. A permitted suite lets many lenders count part of the rent. An unpermitted one usually cannot be counted." },
    { q: "Do I have to go to Surrey to work with you?", a: "No. Everything can run by phone, video and secure document upload, with a local appraiser and your own lawyer or notary. If you would rather meet in person, ask on the first call. My office is in Surrey, and there is no Port Moody branch." }
  ]
};
