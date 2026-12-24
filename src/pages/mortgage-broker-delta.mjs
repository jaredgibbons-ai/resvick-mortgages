import { SITE, ratesStrip, cta, callout, businessSchema } from "../lib/site.mjs";
import { short } from "../lib/short.mjs";
import { censusTable } from "../lib/city-census.mjs";
import { nearbyCallout } from "../lib/nearby.mjs";
import { cityFacts } from "../lib/city-facts.mjs";
import { costToBuy } from "../lib/cost-to-buy.mjs";

const schema = { ...businessSchema(), "@id": SITE.origin + "/mortgage-broker-delta/#service", url: SITE.origin + "/mortgage-broker-delta/", areaServed: [{ "@type": "City", name: "Delta", containedInPlace: { "@type": "AdministrativeArea", name: "British Columbia" } }, { "@type": "Place", name: "North Delta", containedInPlace: { "@type": "City", name: "Delta" } }, { "@type": "Place", name: "Ladner", containedInPlace: { "@type": "City", name: "Delta" } }, { "@type": "Place", name: "Tsawwassen", containedInPlace: { "@type": "City", name: "Delta" } }, { "@type": "AdministrativeArea", name: "Metro Vancouver" }] };

const body = `
${short({
  answer: "I serve Delta by phone, video and in person at my Surrey office, close to North Delta. Delta is three communities with three kinds of property, including farmland and leased land. The work is naming the property type before the offer is written.",
  who: "First-time buyers, movers, renewers and refinancers in North Delta, Ladner and Tsawwassen, including suite, acreage and leasehold properties.",
  next: "Book a 15-minute call and tell me which part of Delta you're looking at."
})}
<p>Delta is really three places. North Delta is the largest community and the most suburban. Ladner, a former fishing village, and Tsawwassen make up South Delta. Delta is also the largest municipality in Metro Vancouver by area, and most of its land is farmland protected by the Agricultural Land Reserve.</p>
<p>That mix matters for a mortgage. A detached house with a suite in North Delta, a farm lot in Ladner and a home on leased land in Tsawwassen are three different files. Lenders don't treat them the same way.</p>
<p>I'm Joshua Resvick, a licensed mortgage broker with Xeva Mortgage LLP. My office is in Surrey, next door to North Delta, and I work with Ladner, Tsawwassen and North Delta clients by phone, video and secure uploads. There is no Delta branch. You get a former underwriter who has funded over 1,000 mortgages, and you can <a href="/contact/">book a 15-minute call</a> to start.</p>

${ratesStrip()}

<h2>North Delta: houses with suites</h2>
<p>North Delta sits next to Surrey, and detached houses with a basement suite are common across Metro Vancouver. The rules are worth knowing, because they decide whether a lender will count the rent.</p>
<p>Delta permits suites in most single detached houses. One suite is allowed per house, and it can't be strata-titled or sold separately. Delta stopped issuing Secondary Suite Rental Permits on April 8, 2024, but you still need a building permit to add a suite. Each suite needs a parking space. There are exceptions for small suites and for homes near frequent transit on Scott Road. Properties with a suite also need a water meter (Delta, Secondary Suites page, read October 2026).</p>
<p>For a lender, a permitted suite means a share of the rent can count toward qualifying. An unpermitted suite usually can't. The <a href="/how-much-suite-income-will-a-lender-count/">suite income page</a> explains the offset and add-back methods. If you are buying a house with a suite, ask for proof of the permit before your subject-removal date.</p>

<h2>Ladner: buying or renewing</h2>
<p>Ladner and Tsawwassen are known together as South Delta. They sit south of the Fraser River, across the George Massey Tunnel from Richmond. Ladner is the river side. It has an old village centre, Delta Hospital and farmland on its edges. (Fraser Health, Delta Hospital, read October 2026).</p>
<p>Most Ladner streets have detached homes, with some duplexes and suites. If a suite is part of your plan, see <a href="/how-much-suite-income-will-a-lender-count/">how much rent a lender will count</a>. The change is in the middle. The City's plan points growth to Ladner Village, Ladner Trunk Road and the Ladner Exchange, with buildings generally up to six storeys in the centre. It expects about 2,050 new homes in that area by 2051. (City of Delta, Official Community Plan 2024, read December 2026). So a Ladner buyer may be weighing a 40-year-old house against a condo that isn't built yet. Those are two different approvals.</p>
<ul>
<li><strong>An older house.</strong> The lender's appraiser looks at condition. If it needs work, read about <a href="/guides/mortgage-on-a-fixer-upper-bc/">financing a fixer-upper</a> first. An insurer may ask about wiring, plumbing, the roof and any oil tank. Get the insurance quote early, because your lender needs proof of coverage before it funds.</li>
<li><strong>Flood risk.</strong> Much of Delta sits in the Fraser River floodplain, behind dikes. The City's community plan says Ladner Village could flood if the dikes failed. (City of Delta, Official Community Plan, read October 2026). Ask your insurer about overland flood coverage before you remove conditions.</li>
<li><strong>A new condo in the village.</strong> Your approval has to hold on the completion date, not the day you sign. The <a href="/presale-mortgages-bc/">presale guide</a> shows how to plan for the wait, and the <a href="/condo-and-townhouse-mortgages/">condo and townhouse page</a> lists what lenders check in the building.</li>
<li><strong>Land beside the house.</strong> Many Ladner properties border the farmland reserve or sit inside it. The farmland section below covers those, and so does my guide to <a href="/farm-and-alr-mortgages-bc/">acreage and ALR mortgages</a>.</li>
</ul>
<p><strong>Renewing in Ladner?</strong> Staying with your lender is usually a signature. <a href="/switch-mortgage-lenders-at-renewal/">Switching to a new lender</a> means the property gets looked at again. For a house on a normal lot that's rarely a problem. For a home on acreage, start earlier, because fewer lenders will take it.</p>

<h2>Tsawwassen: buying or renewing</h2>
<p>Tsawwassen sits on the southwest corner of Delta, near the BC Ferries terminal and Boundary Bay. Its streets are mostly detached homes. Growth is planned around the centre at 56 Street and 12 Avenue, along 56 Street, at Southlands, and in the last phase of Tsawwassen Springs. The City projects about 4,800 new homes in Tsawwassen by 2051. (City of Delta, Official Community Plan 2024, read December 2026).</p>
<p>Thinking of a new home there? The mortgage has to hold until <a href="/presale-mortgages-bc/">a presale completes</a>, and <a href="/mortgage-pre-approval-bc/">a real pre-approval</a> should come before you sign.</p>
<p>Start with one question: is it freehold or leasehold? With freehold you own the land. Homes on Tsawwassen First Nation land are commonly leasehold. That brings in the rules for <a href="/leasehold-mortgages-bc/">leasehold mortgages</a> and <a href="/first-nations-land-mortgages-bc/">First Nations land</a>. Two houses a short drive apart can need different lenders. The section on leased land below explains why.</p>
<p>The answer matters again at renewal. Your current lender already knows the lease. A new lender has to read it and count the years left. If your Tsawwassen home is leasehold, give yourself extra time before the maturity date so a switch is a real option. The <a href="/mortgage-renewal-bc/">renewal guide</a> has the full timeline. The <a href="/mortgage-renewal-calculator/">renewal calculator</a> shows whether a move is worth the work.</p>

<h2>Downsizing in South Delta</h2>
<p>Some owners in Ladner and Tsawwassen want a smaller home without leaving the area. The gap between the two typical values in Delta is wide: $1,353,000 for a house and $722,000 for a condo or townhouse. (BC Assessment, Lower Mainland 2026 Property Assessments, January 2, 2026, read December 2026). For many, that means a much smaller mortgage or none.</p>
<p>The hard part is timing. There may be only a few suitable homes for sale nearby at any one time, so some people buy first and sell second. That can take <a href="/bridge-financing/">bridge financing</a>, and a lender usually wants a firm sale before it says yes. The <a href="/downsizing-and-your-mortgage/">downsizing guide</a> works through both orders. If you'd sooner stay put and use the equity, compare a <a href="/reverse-mortgage-bc/">reverse mortgage</a> with the other choices first.</p>

<h2>Incomes in Delta</h2>
<p>The 2021 Census puts Delta's median household income at $108,000 for 2020, with 15.8 percent of workers self-employed. Retail, health care, and transportation and warehousing were the top three industries, and construction came a close fourth. (Statistics Canada, 2021 Census Profile, read October 2026). Transport and warehousing matters in a city beside a port and an airport. Overtime and shift pay are common in that work. Lenders usually average that pay over two years instead of counting the best month.</p>
${censusTable("delta")}

${costToBuy("Delta", [["Typical house", 1353000], ["Typical condo or townhouse", 722000]], "Lower Mainland")}
<h3>Where first-time buyers in Delta often start</h3>
<p>Both typical values fell about 4 to 5 percent from the year before. (BC Assessment, Lower Mainland 2026 Property Assessments, January 2, 2026, read December 2026). Even so, the gap between the two columns is wide. At the typical condo or townhouse value, a first-time buyer is under the $835,000 limit for the BC transfer tax exemption. At the typical detached value, that exemption is gone, and the minimum down payment is over $110,000.</p>
<p>That is why many first-time buyers in Delta start with a townhouse or condo. North Delta's Scott Road and Nordel areas and Ladner Village are where the City is planning more of those homes. A few things can make the first step smaller:</p>
<ul>
<li><strong>Use every program you qualify for.</strong> The FHSA and the Home Buyers' Plan can be used together, and each buyer on a purchase can use both. The <a href="/first-time-home-buyer-bc/">first-time buyer guide</a> shows the order.</li>
<li><strong>A gift from family.</strong> Most lenders accept a down payment gifted by immediate family, with a signed gift letter and the money in your account before closing. The <a href="/gifted-down-payment/">gifted down payment guide</a> covers the paperwork.</li>
<li><strong>A house with a permitted suite.</strong> In North Delta, rent from a permitted suite can raise what you qualify for, as the suite section explains.</li>
<li><strong>Pre-approval before touring.</strong> With such a wide gap between a townhouse and a house, know your number first. The <a href="/mortgage-pre-approval-bc/">pre-approval guide</a> explains what a real one checks.</li>
</ul>

<h2>Ladner and the farmland</h2>
<p>South of the Fraser, Ladner is surrounded by flat, fertile land. The Agricultural Land Reserve keeps most of it in farming. That shapes what you can build, what you can use the land for, and how a lender sees it.</p>
<p>Many residential lenders limit how much land value they'll count. They give farm buildings little or no lending value, and they decline where the property is mainly a business. A hobby property with a house, a barn and a few animals is a different file from a working farm. The <a href="/farm-and-alr-mortgages-bc/">farm and ALR mortgage page</a> explains the difference.</p>
<p>The practical step is simple. Before you write an offer on anything with land, tell me what you plan to do with it. Then the financing condition is realistic, and you aren't left searching for a lender after the deposit is down.</p>

<h2>Tsawwassen First Nation lands: leased, not owned outright</h2>
<p>Part of Tsawwassen is Tsawwassen First Nation land. Homes there are commonly on long-term leases, not on land you own outright. The First Nation describes them as 99-year leases (Greater Vancouver Realtors member news, Tsawwassen First Nation development, read October 2026).</p>
<p>A leasehold home can be a good fit for some buyers, but it's a different mortgage. Some lenders won't lend on leasehold at all. Others will, and they want to read the lease and check what is left of the term. Resale rules and costs can also differ from a normal freehold home. So the lender and the lawyer need the lease early. My page on <a href="/leasehold-mortgages-bc/">leasehold mortgages</a> lists the questions lenders ask, and the page on <a href="/first-nations-land-mortgages-bc/">First Nations land mortgages</a> covers the First Nation side.</p>
<p>If you are looking at a Tsawwassen property, find out first whether it's freehold or leasehold. The listing and the REALTOR® can tell you. Then bring the details to me before you commit.</p>

<h2>Water on three sides, and the roads out</h2>
<p>Delta is bordered by the Fraser River, the Strait of Georgia and Boundary Bay. The Tsawwassen ferry terminal sits at the southwest edge. Highway 99 runs through the George Massey Tunnel to Richmond.</p>
<p>Lenders don't care where you commute. They care how you're paid. Salary, shift work, commission and self-employment income are each read differently. The <a href="/self-employed-mortgage-bc/">self-employed mortgage hub</a> covers business income, and the <a href="/mortgage-pre-approval-bc/">pre-approval page</a> explains how a real pre-approval works before you start touring homes.</p>

<h2>What I do for Delta clients</h2>
<ol>
<li><strong>Names the property type first.</strong> Suite, farm, acreage or leasehold, each is identified before the offer is written, so the financing condition is realistic.</li>
<li><strong>Lays lenders out side by side.</strong> The <a href="/lender-comparison-report/">Lender Comparison Report</a> compares rate, term, penalty method, prepayment room and portability, so a leasehold or farm-edge property is not judged on rate alone.</li>
<li><strong>Keeps the file moving.</strong> Documents go through secure links, and I talk to your REALTOR®, lawyer and appraiser myself.</li>
<li><strong>Checks back after funding.</strong> With <a href="/mortgage-aftercare-program/">Resvick Aftercare</a> I review your mortgage once a year and contact you about six months before maturity, so the renewal gets compared.</li>
</ol>

${callout("What you pay", "<p>Most Delta purchases and renewals go to A lenders, where the lender pays me and your cost is nothing. Leasehold, farm-edge and unusual-income files sometimes need a B or private lender. Any fee to you on those must appear in writing before you commit.</p>")}

<h2>Private, construction, commercial and self-employed mortgages in Delta</h2>
<p>Not every Delta file is a plain purchase with a salary. These four come up often enough to plan for.</p>
<h3>Self-employed in Delta</h3>
<p>About 15.8 percent of Delta workers were self-employed in the 2021 Census. Trades, trucking and farm businesses are all part of that. Lenders usually read your last two years of tax returns, not your sales. If write-offs have pulled your income down, a few lenders offer other routes, at a higher cost. The <a href="/self-employed-mortgage-bc/">self-employed hub</a> explains them, and owner-operators can start with the <a href="/mortgages-for-truckers-and-owner-operators/">trucker page</a>.</p>
<h3>Private mortgages in Delta</h3>
<p>A private mortgage is a short-term loan based mostly on the equity in a property. In Delta it tends to come up in three cases. Someone buys before their sale closes, needs to clear a tax bill or debts while credit recovers, or owns a property most lenders won't take. Private loans cost more and usually run for a year or two. The plan to move back to a regular lender matters as much as the rate. Any fee is shown in writing before you commit. See <a href="/private-mortgage-lending-bc/">private mortgage lending</a>.</p>
<h3>Building a garden suite or adding units</h3>
<p>Delta now allows four units on most residential lots, and six within 400 metres of frequent transit on Scott Road. A lot can have one secondary suite and up to two garden suites or coach houses. Lots in the farmland reserve or outside the urban boundary can have up to three units. (City of Delta, letter to the Province on small-scale multi-unit housing, June 2024, read October 2026). Building on a lot you own usually means a refinance, or a construction mortgage that pays out in stages as the work is done. The <a href="/construction-and-self-build-mortgages-bc/">construction and self-build guide</a> explains the draws. The <a href="/secondary-suite-refinance/">secondary suite refinance page</a> covers adding a unit.</p>
<h3>Commercial mortgages in Delta</h3>
<p>Delta has a lot of working land beside the port, the river and the farmland reserve. If you want to buy the building your business runs from, a warehouse or a mixed-use property, I arrange <a href="/commercial-mortgages-bc/">commercial mortgages</a>. A commercial lender looks at the property and the business as well as you. On commercial files the borrower pays my fee, and it is set out in writing before you sign anything.</p>

<h2>Renewing and refinancing in Delta</h2>
<p><strong>Renewing owners</strong> in Delta get the same advice as anywhere: the letter is a first offer. The <a href="/mortgage-renewal-bc/">renewal guide</a> has the timeline and the late-2024 switching rules. Then run your figures through the <a href="/mortgage-calculators/">mortgage calculators</a>, including the <a href="/mortgage-calculators/#renewal">renewal scenario tool</a>.</p>
<p><strong>Refinancing</strong> for debt, a renovation or a suite begins with the break-even math, ahead of any talk about rates. For how a rate is set, see the <a href="/mortgage-rates-bc/">BC mortgage rates hub</a>.</p>

<h2>Nearby</h2>
<p>North Delta borders Surrey, where my office is. The <a href="/mortgage-broker-surrey/">Surrey page</a> has the address and what to bring for an in-person meeting. Across the tunnel, the <a href="/mortgage-broker-richmond/">Richmond page</a> covers the other side of Highway 99.</p>


${cityFacts("delta")}
${nearbyCallout("delta", callout)}

${cta({ title: "Talk to a broker who serves Delta", text: "Book a 15-minute call. Tell me which part of Delta and what kind of property. You'll leave knowing how a lender will read it and what to gather first." })}

`;

export default {
  slug: "/mortgage-broker-delta/",
  h1: "Mortgage broker in Delta, BC: North Delta, Ladner and Tsawwassen",
  lede: "Buying your first home in Delta, moving within it, or renewing? I'm Joshua Resvick, with Xeva Mortgage LLP, and I serve North Delta and South Delta from my Surrey office. Suites, farmland, flood plain and leased land, read the way a lender reads them.",
  crumbs: [["Home", "/"], ["Serving Delta", "/mortgage-broker-delta/"]],
  nav: "/about-joshua-resvick/",
  body,
  schema: [schema],
  faqs: [
    { q: "Can I get a mortgage on a home on Tsawwassen First Nation land?", a: "Sometimes. Homes there are commonly on long-term leases, not land you own outright. Some lenders will not lend on leasehold at all, and others will after reading the lease and checking the remaining term. Find out whether a property is freehold or leasehold before you make an offer, then bring the details to me." },
    { q: "Does Delta allow a basement suite, and will a lender count the rent?", a: "Delta permits one suite in most single detached houses, with a building permit, and suites cannot be strata-titled. A lender generally counts rent only from a suite that is permitted and documented, and the share counted varies. Ask for proof of the permit before you remove your subject conditions." },
    { q: "Can I finance a farm or acreage in Ladner?", a: "Often, but not with every lender. Land in the Agricultural Land Reserve is limited to farm use, and many residential lenders cap the land value they count and decline working farms. Identify the property type with me before the offer is written so the financing condition is realistic." },
    { q: "Does it matter which part of Delta I buy in?", a: "To a lender, the property type matters more than the community. A detached house, a farm lot and a leasehold home are three different files, and any of them can appear in Delta. I check the type, the lot and your income together, then pick the lender whose rules fit." },
    { q: "Can you help with a mortgage renewal in Ladner or Tsawwassen?", a: "Yes. Send me the renewal letter and I'll compare it with other lenders. A house on a normal lot is usually simple to move. Leased land and acreage take longer, because a new lender reviews the property or the lease again. For those, start at least four months before your maturity date." },
    { q: "My mortgage is with a local credit union. Can I still switch at renewal?", a: "Usually, yes, if you qualify with the new lender. BC credit unions are provincially regulated and may use their own rules, so the stress test exemption for switches may not apply the same way. I check that before you apply, along with how the mortgage is registered." },
    { q: "Do I have to travel to Surrey to work with you?", a: "No. Everything can be done by phone, video and secure document upload, and your lawyer or notary handles the signing. If you would like to meet in person, my office is in Surrey, close to North Delta, and you can book a time there." },
    { q: "Do you help first-time buyers in Delta?", a: "Yes. At BC Assessment's typical 2026 value for a Delta condo or townhouse, a first-time buyer is under the $835,000 limit for the transfer tax exemption. Most typical detached homes are well above it. I start with a pre-approval, then show how the FHSA, the Home Buyers' Plan and any family gift fit together." },
    { q: "Do you arrange private mortgages in Delta?", a: "Yes, when a regular lender is not the right fit for now. Private loans are short term, based mostly on equity, and cost more than a bank mortgage. They suit a clear plan, such as bridging a sale or clearing debts while credit recovers. Any fee is shown in writing before you commit." },
    { q: "Can I get a mortgage to build a garden suite or coach house in Delta?", a: "Often, yes. Delta allows up to two garden suites or coach houses on many lots, within its four-unit limit. The money usually comes from a refinance or a construction mortgage that pays out in stages. Confirm the zoning for your lot with the City, then bring me the plans and the builder's quote." },
    { q: "Is flood insurance an issue when buying in Ladner?", a: "It is worth checking. Much of Delta sits in the Fraser River floodplain behind dikes, and the City's plan notes Ladner Village could flood if the dikes failed. Get an insurance quote, including overland flood coverage, before you remove conditions, because a lender needs proof of insurance before it funds." }
  ]
};
