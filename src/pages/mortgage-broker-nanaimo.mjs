import { short } from "../lib/short.mjs";
import { SITE, ratesStrip, cta, callout, businessSchema } from "../lib/site.mjs";
import { censusTable } from "../lib/city-census.mjs";
import { nearbyCallout } from "../lib/nearby.mjs";
import { cityFacts } from "../lib/city-facts.mjs";
import { costToBuy } from "../lib/cost-to-buy.mjs";

const schema = { ...businessSchema(), "@id": SITE.origin + "/mortgage-broker-nanaimo/#service", url: SITE.origin + "/mortgage-broker-nanaimo/", areaServed: [{ "@type": "City", name: "Nanaimo", containedInPlace: { "@type": "AdministrativeArea", name: "British Columbia" } }, { "@type": "AdministrativeArea", name: "Central Vancouver Island" }] };

const body = `
${short({ answer: "Yes, you can work with a mortgage broker in Nanaimo without one being in town. I serve the city from my Surrey office by phone and video. The appraisal and the signing happen locally.", who: "Nanaimo buyers, ferry commuters, families moving to the Island and anyone renewing.", next: "Book a 15-minute call, or check your numbers first with the <a href=\"/mortgage-calculators/#affordability\">affordability calculator</a>." })}
<p>Nanaimo sits where Vancouver Island comes closest to the mainland. A lot of its housing story follows from that. Two BC Ferries terminals, Departure Bay and Duke Point, link the city to Metro Vancouver. Seaplanes and a helicopter service also run to downtown Vancouver (City of Nanaimo, Getting Here, read October 2026).</p>
<p>So Nanaimo is a city of commuters and people who moved here. Plenty of them have one foot on each side of the strait. That makes the mortgage questions a little different from a purely local market.</p>
<p>I'm Joshua Resvick, a licensed mortgage broker with Xeva Mortgage LLP. I serve Nanaimo and the mid-Island from my Surrey office. I work by phone, video and secure document upload. I don't keep a Nanaimo branch, and the process doesn't need one.</p>
<p>I have funded over 1,000 mortgages. Before I became a broker, I spent five years as a mortgage underwriter. I work every file myself.</p>

${ratesStrip()}

<h2>The ferry-commuter purchase</h2>
<p>Here's a common Nanaimo buyer. They work for a Lower Mainland employer, in person some days and at home on others. They're buying on the Island for more space at a better price.</p>
<p>The mortgage doesn't care where you work. The lender does care about two things. The home must be your main home, and your job must be steady. A few practical points:</p>
<ul>
<li><strong>Remote and hybrid jobs</strong> are documented like any other job. You'll need an employment letter, pay stubs and T4s. If your role is remote by agreement, ask for a line in the letter that says so. It heads off a question later.</li>
<li><strong>Keeping a mainland home</strong> while you buy in Nanaimo changes the file. If you're selling it, the sale money becomes your down payment. The timing may then need <a href="/bridge-financing/">bridge financing</a>. If you're keeping it as a rental, the lender counts that mortgage and a share of the rent. The <a href="/converting-your-home-to-a-rental/">converting your home to a rental</a> page walks through the steps.</li>
<li><strong>Moving your current mortgage</strong> to the new home is called porting. It can save you a penalty if your lender allows it and the dates line up. Portability is one of the terms I compare before you pick a lender.</li>
</ul>

${costToBuy("Nanaimo", [["Typical house", 769000], ["Typical strata home", 451000]], "Vancouver Island")}
<p>For context, Ladysmith's typical house was $723,000 and Parksville's was $774,000. Duncan, 50 minutes south, was $592,000. The <a href="/mortgage-broker-vancouver-island/">Vancouver Island overview</a> lines up every Island town.</p>

<h2>Incomes in Nanaimo</h2>
<p>Nanaimo's median household income was $75,500 for 2020, and 16.3 percent of workers were self-employed. Health care, retail and construction were the three largest industries. (Statistics Canada, 2021 Census Profile, read October 2026). The median is lower than in most of the Lower Mainland. Some buyers close that gap with equity from a sale on the mainland, or with a spouse's income earned across the water. Lenders ask for proof of both. I help you collect the paperwork so the file is complete.</p>
${censusTable("nanaimo")}

<h2>Nanaimo housing and suites</h2>
<p>Nanaimo has older character streets near the harbour. It has settled subdivisions in the north and south ends. It also has newer townhouses and condos, plus rural lots at the edges.</p>
<p>Homes with suites are a big part of the market, and the City's rules are specific. The source is the City's own guide (City of Nanaimo, Secondary Suites: Building Code and Zoning Requirements, revised September 2024). Here's what it says.</p>
<ul>
<li>A suite in a house can use up to 40 percent of the home's living space, to a maximum of 100 square metres.</li>
<li>On some lots, a suite can go in a separate building instead.</li>
<li>Each suite needs its own parking spot on the property.</li>
</ul>
<p>Rules change. Check with the City before you count on a suite being legal.</p>
<p>A legal suite with proof of rent can help you qualify. Lenders count part of that rent. Some subtract it from your housing costs. Others add a share to your income. The <a href="/how-much-suite-income-will-a-lender-count/">suite income page</a> shows both methods on the same numbers.</p>
<p>Already own and want to add a suite? The <a href="/secondary-suite-refinance/">secondary suite refinance</a> program lets you borrow against the home's value after the work is done. Conditions apply.</p>

<h2>Condos and townhouses in Nanaimo</h2>
<p>A typical Nanaimo strata home was assessed at $451,000 for 2026, against $769,000 for a house. That gap makes a condo or townhouse the usual first step. Under $500,000, a qualifying first-time buyer pays no property transfer tax at all.</p>
<p>Strata files have their own checks. Lenders read the strata's depreciation report and recent minutes, and they count the monthly fee in your ratios. A big repair on the horizon, such as a roof, envelope or elevator job, can mean a special levy. Ask your REALTOR® for the Form B and the minutes before you remove conditions. The <a href="/condo-and-townhouse-mortgages/">condo and townhouse page</a> covers what lenders look for.</p>
<p>Buying a new condo before it's built? A presale can take two to four years to finish, and your approval has to hold up at completion. The <a href="/presale-mortgages-bc/">presale mortgage page</a> explains how to protect yourself.</p>

<h2>Hospital and university jobs</h2>
<p>Health care is Nanaimo's largest industry, and it's growing. A new BC Cancer centre is being built at Nanaimo Regional General Hospital. The Province puts the cost at about $311 million, with opening planned for 2028. The hospital also recently added an intensive care unit, a high acuity unit and a new MRI. (Government of BC news release, October 31, 2025, read November 2026).</p>
<p>New services bring new hires: nurses, technologists, pharmacists and support staff. Vancouver Island University's main campus adds faculty and staff on term contracts too. Lenders read these jobs differently:</p>
<ul>
<li><strong>Permanent staff</strong> usually need only a job letter and recent pay stubs, even if they're new to the role.</li>
<li><strong>Casual and part-time staff</strong> often need a two-year history of hours. Some lenders accept less with the same employer. The <a href="/mortgages-for-nurses-and-healthcare-workers/">health care workers page</a> sets out the usual rules.</li>
<li><strong>Sessional and term faculty</strong> are often read like contract workers. The <a href="/mortgages-for-teachers-and-school-staff/">teachers and school staff page</a> covers contracts that renew each term.</li>
</ul>
<p>Moving here for one of these jobs? A signed offer letter is usually enough to start. You can get pre-approved before you leave the mainland.</p>

<h2>Self-employed, construction, refinance and reverse mortgages in Nanaimo</h2>
<p>Ferry commuters, hospital staff, families and retirees all buy in Nanaimo. These four services come up most after a plain purchase.</p>
<h3>Self-employed mortgages in Nanaimo</h3>
<p>About 16.3 percent of Nanaimo workers were self-employed in the 2021 Census, and construction was one of the top three industries. A lender reads two years of tax returns, after expenses, and averages a busy year with a slow one. Low declared income after write-offs? A few lenders look past it, at a higher rate. The <a href="/self-employed-mortgage-bc/">self-employed hub</a> and the <a href="/mortgage-for-contractors/">contractor page</a> explain them.</p>
<h3>Building a suite or carriage house in Nanaimo</h3>
<p>Nanaimo council adopted its small-scale multi-unit housing zoning on June 17, 2024. The City's suite guide sets out the building code and zoning rules for adding a unit. That's usually a construction mortgage paid in draws, or a refinance for something smaller. The draw schedule is explained in the <a href="/construction-and-self-build-mortgages-bc/">self-build guide</a>.</p>
<h3>Refinancing a Nanaimo home</h3>
<p>A refinance can fund a suite, clear debt or release equity for a move. The usual limit is 80 percent of what the home appraises at. The <a href="/secondary-suite-refinance/">secondary suite refinance program</a> lets some owners borrow against the value after the work is done. Breaking a term early costs a penalty, so that's the first number I check. The <a href="/refinance-mortgage-bc/">refinancing guide</a> walks through it.</p>
<h3>Reverse mortgages in Nanaimo</h3>
<p>Retirees are one of the groups moving to Nanaimo. If you're at least 55, a <a href="/reverse-mortgage-bc/">reverse mortgage</a> can free up equity while you stay put, with repayment when you sell, move out or pass away. Interest builds up over time, so it suits some households and not others. HomeEquity Bank is the lender I use, and the <a href="/reverse-mortgage-calculator-bc/">reverse mortgage calculator</a> shows a rough amount.</p>

<h2>Who I help in Nanaimo</h2>
<p><strong>First-time buyers.</strong> For many households priced out of the coast, a first home in Nanaimo is within reach. The same programs apply here as anywhere in BC. That means the property transfer tax exemption, the First Home Savings Account, the Home Buyers' Plan and the GST rebate on new homes. The <a href="/first-time-home-buyer-bc/">first-time home buyer guide</a> explains the order to use them in. The <a href="/bc-property-transfer-tax-calculator/">property transfer tax calculator</a> gives the exact tax at any price.</p>
<p><strong>Families and retirees moving here.</strong> Many arrive from the mainland or another province. They often bring equity from a sale and a pension or a new job. Lenders document pension and investment income differently from a salary. And a signed job offer can often stand in for a start date that hasn't come yet.</p>
<p><strong>Homeowners renewing.</strong> Your lender's renewal letter is an opening offer. The <a href="/mortgage-renewal-bc/">renewal guide</a> explains what to compare. Rules from late 2024 make it easier to move an uninsured mortgage at maturity. You can switch to a new federally regulated lender without a new stress test. The catch is that the balance and amortization can't go up.</p>
<p><strong>Self-employed and seasonal workers.</strong> Nanaimo has trades, tourism, marine and forestry work. It also has a university and a hospital. That's a wide mix of income types. The <a href="/self-employed-mortgage-bc/">self-employed mortgage hub</a> covers how lenders read tax returns. It also covers the options when your returns don't tell the whole story.</p>

${callout("The cost of using a broker", "<p>On a mortgage placed with an A lender, the lender pays the broker. You pay nothing for the service. Fees come up only on some B-lender, private and commercial files. BC rules require those fees in writing before you commit. You'll know which kind of file yours is on the first call.</p>")}

<h2>How it works from the Island</h2>
<p>It starts with a 15-minute call by phone or video. Your documents go through a secure upload link, never by email. I review them the way an underwriter would. Then I pick the lenders whose rules fit your file.</p>
<p>You get a written <a href="/lender-comparison-report/">Lender Comparison Report</a>. It sets rate, term, penalty method, prepayment privileges and portability side by side.</p>
<p>A Nanaimo appraiser does the appraisal. You sign with a local lawyer or notary. I send dates and documents straight to your REALTOR® and lawyer.</p>
<p>After funding, <a href="/mortgage-aftercare-program/">Resvick Aftercare</a> keeps your mortgage under review. You get a yearly check-in and a call about six months before your term ends.</p>

<h2>Calculators</h2>
<p>Every calculator on this site shows the full result right away. None of them ask for your email. Nanaimo buyers usually start with the <a href="/mortgage-calculators/#affordability">affordability calculator</a>, which applies the stress test. Next comes the <a href="/mortgage-calculators/#closing-costs">closing cost calculator</a> for the total cash you'll need.</p>
<p>Keeping a mainland home? Try the <a href="/mortgage-calculators/#offset">rental offset tool</a>. It shows how that home's rent would be counted. The full set is on the <a href="/mortgage-calculators/">calculators page</a>.</p>

<h2>Nearby</h2>
<p>I serve the whole Island. The <a href="/mortgage-broker-duncan/">Duncan page</a> covers the Cowichan Valley to the south, and the <a href="/mortgage-broker-victoria/">Victoria page</a> covers the Capital Region, including government and military income. If you serve in the Forces, read about <a href="/mortgages-for-military-and-veterans/">military and veteran mortgages</a> before a posting. For the mainland side of a two-place life, see the <a href="/mortgage-broker-vancouver/">Vancouver page</a>. Current rates and how your rate gets set are on the <a href="/mortgage-rates-bc/">BC mortgage rates hub</a>.</p>

<p>If a home near Nanaimo sits on First Nation land, it is a different kind of file. I found no First Nation leasehold homes for sale in the city today. Plans exist for leased land on the Snuneymuxw te'tuxwtun lands (Snuneymuxw First Nation, 2026 member vote materials, read October 2026). In October 2025, Canada added 78.8 hectares of former defence land at te'tuxwtun, near Mount Benson, to Snuneymuxw reserve land. (Government of Canada news release, October 16, 2025, read November 2026). Snuneymuxw signed a treaty with James Douglas in 1854, which the Supreme Court of Canada has recognized as valid. I arrange mortgages on reserve land, leased land and First Nation land through a lender that works on it. See <a href="/first-nations-land-mortgages-bc/">First Nations land mortgages</a>.</p>


${cityFacts("nanaimo")}
${nearbyCallout("nanaimo", callout)}

${cta({ title: "Talk to a broker who serves Nanaimo", text: "Book a 15-minute call. Buying on the Island while keeping a mainland job or home? Say so in your first message, and I'll plan the file around it." })}

<p>Resvick Mortgages is listed on Google as a mortgage broker serving BC from Surrey. Found this page by searching for a broker in Nanaimo? The <a href="/contact/">contact page</a> has the phone number, the email address and what to have ready.</p>
`;

export default {
  slug: "/mortgage-broker-nanaimo/",
  h1: "Mortgage broker serving Nanaimo and the mid-Island",
  lede: "I'm Joshua Resvick, with Xeva Mortgage LLP, and I serve Nanaimo from my Surrey office by phone and video: first homes, ferry-commuter purchases, suite homes, relocations and renewals.",
  crumbs: [["Home", "/"], ["Serving Nanaimo", "/mortgage-broker-nanaimo/"]],
  nav: "/about-joshua-resvick/",
  body,
  schema: [schema],
  faqs: [
    { q: "How much do I need to buy a typical home in Nanaimo?", a: "At BC Assessment's typical 2026 values, a $769,000 house needs at least $51,900 down, and a $451,000 strata home needs $22,550. A qualifying first-time buyer pays about $5,380 in transfer tax on the house and none on the strata home. Legal fees, an inspection and adjustments come on top." },
    { q: "Can I buy in Nanaimo while working for a Vancouver employer?", a: "Yes. Lenders document remote and hybrid employment the same way as any job: an employment letter, pay stubs and T4s. A line in the letter confirming the role is remote by agreement avoids questions. What the lender needs is that the Nanaimo home will be your principal residence and that your employment is stable." },
    { q: "I want to keep my mainland home as a rental and buy in Nanaimo. Is that possible?", a: "Often, if you qualify carrying both. The lender counts the existing mortgage and property costs and, usually, a share of the documented rent. Whether the rent is offset against costs or added to income depends on the lender and changes the result. I run the numbers both ways before you decide which home to buy." },
    { q: "Do you have an office in Nanaimo?", a: "No. My office is in Surrey, and I serve Nanaimo by phone, video and secure document exchange. The appraisal is done locally and you sign with a Nanaimo lawyer or notary. Brokers in BC are licensed by BCFSA for the whole province, and lenders lend province-wide, so where the broker sits does not affect the mortgage." },
    { q: "Will a lender count the rent from a Nanaimo basement suite?", a: "If the suite is legal under the City of Nanaimo's zoning and building rules and the rent can be documented, most lenders count a share of it. The share and the method vary by lender. An unpermitted suite usually cannot be counted. The suite income page on this site explains the offset and add-back methods with worked examples." },
    { q: "Can I port my current mortgage to a home in Nanaimo?", a: "If your mortgage is portable and your lender approves the new property and your current income, yes, and it can avoid a prepayment penalty. The dates between the sale and the purchase have to line up, and some lenders allow a short gap. Portability is one of the terms I compare in every Lender Comparison Report for exactly this reason." }
  ]
};
