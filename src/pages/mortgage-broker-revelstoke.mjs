import { SITE, ratesStrip, cta, callout, businessSchema } from "../lib/site.mjs";
import { short } from "../lib/short.mjs";
import { censusTable } from "../lib/city-census.mjs";
import { nearbyCallout } from "../lib/nearby.mjs";
import { cityFacts } from "../lib/city-facts.mjs";

const schema = { ...businessSchema(), "@id": SITE.origin + "/mortgage-broker-revelstoke/#service", url: SITE.origin + "/mortgage-broker-revelstoke/", areaServed: [{ "@type": "City", name: "Revelstoke", containedInPlace: { "@type": "AdministrativeArea", name: "British Columbia" } }, { "@type": "AdministrativeArea", name: "Columbia-Shuswap Regional District" }] };

const body = `
${short({
  answer: "I serve Revelstoke by phone and video from my Surrey office. Buyers here include rail and hydro workers, ski resort staff, remote workers and second-home owners. You can start the mortgage before you ever drive in.",
  who: "Buyers and owners in Revelstoke and nearby rural areas. That includes rail, hydro, forestry and resort workers, and people moving to the mountains.",
  next: "Book a 15-minute call and tell me how you are paid and what kind of home you want."
})}
<p>Revelstoke sits on the Trans-Canada Highway between the Okanagan and the Rockies. Tourism Revelstoke lists Kelowna about 187 km away. Kamloops is about 211 km and Calgary about 410 km (Tourism Revelstoke, Getting Here, June 29, 2026, read October 2026). It is a small city with big-city prices. Rail, hydro, forestry, skiing and remote jobs all shape the mortgage files here.</p>
<p>My name is Joshua Resvick, and I'm a mortgage broker with Xeva Mortgage LLP. I was an underwriter for five years before I started brokering, which means I know how a lender reads rail pay, seasonal resort income and a mountain-town strata. My office is in Surrey, and Revelstoke clients work with me by phone, video and secure upload. I don't have a Revelstoke office. You can <a href="/contact/">book a 15-minute call</a> from home, a locomotive cab or the lift line.</p>

${ratesStrip()}

<h2>Rail, hydro and resort pay: how lenders read each</h2>
<p>Pay in Revelstoke comes from several places. Each looks different on a file.</p>
<ul>
<li><strong>Rail.</strong> In May 2026 CPKC said it was moving about 125 conductor and engineer jobs to Kamloops. It cited the cost of living, especially housing (CFJC Today, CPKC moving 125 jobs to Kamloops, May 11, 2026, read October 2026). If you work for the railway, your base location matters to a lender. Tell me if a transfer is possible.</li>
<li><strong>BC Hydro.</strong> The Province says BC Hydro will add a sixth, 500 MW unit to the Revelstoke station. Service is expected by December 2032 (BC Government News, Optimizing BC Hydro assets, June 17, 2026, read October 2026). There will be no work camp, so workers will live in existing Revelstoke housing (BC Hydro, Revelstoke Unit 6 Open House, April 13, 2026, read October 2026). A construction job is a contract. A lender may ask how long it runs.</li>
<li><strong>Skiing and tourism.</strong> The 2025-26 season at Revelstoke Mountain Resort ran from early December to April 12, 2026 (Revelstoke Mountaineer, Revelstoke Mountain Resort wraps 2026 winter season, read October 2026). Pay that stops in the off season is harder to count. Many lenders average two years. Some count only the months you are paid. Policies vary, so I check before you apply.</li>
<li><strong>Forestry and trades.</strong> Wood products firms remain part of the local economy (Revelstoke Mountaineer, For Revelstoke's wood industries, diversity is key, March 2021, read October 2026). See the <a href="/mortgage-for-contractors/">contractor page</a> if you work in the trades.</li>
<li><strong>Remote workers.</strong> The share of residents working from home rose from 6 percent to 12 percent between 2016 and 2021 (City of Revelstoke, 2024 Housing Needs Report, November 27, 2024, read October 2026). A permanent job with an employer elsewhere is usually read like a local one. Self-employed remote workers need two years of tax returns.</li>
</ul>
<p>Shift workers can also read my page for <a href="/mortgages-for-camp-mine-and-shift-workers/">camp, mine and shift workers</a>. The <a href="/self-employed-mortgage-bc/">self-employed hub</a> explains the routes for owners.</p>

<h2>Incomes in Revelstoke</h2>
<p>Revelstoke's median household income was $96,000 for 2020. About 14.9 percent of workers were self-employed, or 745 of 5,010 in the labour force. Accommodation and food services was the largest industry by a wide margin, with about 910 workers. Retail and health care were level at about 485 each, and construction was close behind at about 480. (Statistics Canada, 2021 Census Profile, read October 2026). Resort work often comes with changing hours, seasonal layoffs and tips. A lender wants to see steady income over time, so expect to show two years of tax slips and pay records. Owners of small businesses make up a large part of the workforce too. The census is from 2021, so it does not show later job changes, such as the railway moves described below.</p>
${censusTable("revelstoke")}

<h2>What homes cost</h2>
<p>BC Assessment's typical single-family value for 2026 was $881,000 in Revelstoke, up 2 percent. The release gives no condo or townhouse value for the city (BC Assessment, Southern Interior 2026 Property Assessments Announced, January 2, 2026, read October 2026). That is an assessed value, not a sale price. The City's housing report said ownership costs rose about 182 percent from 2017 to 2023. Median household income rose about 28 percent from 2016 to 2021 (City of Revelstoke, 2024 Housing Needs Report, November 27, 2024, read October 2026). The 2025 living wage is $27.80 an hour. The City ties it mainly to housing costs (City of Revelstoke, Living Wage release, November 18, 2025, read October 2026).</p>
<p>A higher price means a bigger down payment. The <a href="/down-payment-guide-bc/">down payment guide</a> and the <a href="/closing-costs-bc/">closing costs guide</a> show what to set aside. Test your own numbers in the <a href="/mortgage-calculators/">mortgage calculators</a>, and read the <a href="/mortgage-rates-bc/">BC rates hub</a> for how rates work. If you sell elsewhere to buy here, a <a href="/bridge-financing/">bridge loan</a> may cover a gap.</p>
<p>In 2021, 385 homes (10 percent) had no usual residents, up from 5 percent in 2006. Those include holiday homes and short-term rentals. About two-thirds of homes were built before 1981 (City of Revelstoke, 2024 Housing Needs Report, November 27, 2024, read October 2026). Older homes call for a full inspection. The <a href="/purchase-plus-improvements/">purchase plus improvements page</a> explains how a lender can fold repairs into the mortgage.</p>

<h2>Homes with local-worker rules</h2>
<p>Revelstoke is working on homes that only local workers can buy. The City and Community Futures Revelstoke are developing a program called Revy Own. Homes must be used as primary residences by local workers and families, with resale prices capped. As of September 2025, the cap, price and number of homes were not set (City of Revelstoke, Revy Own release, September 26, 2025, read October 2026). Earlier coverage said a mortgage product was being developed with a local credit union.</p>
<p>A resale cap changes how a lender sees the home. It may be worth less to a lender than a similar open-market home. The rules can also limit who you can sell to. If a listing mentions a covenant, a housing agreement or a price cap, send the papers to me before you offer. Some older housing agreements are being removed. Council repealed several of these bylaws in late 2025 (City of Revelstoke, Council Highlights, November 25, 2025, read October 2026). Ask your lawyer to search title.</p>

<h2>Short-term rentals</h2>
<p>Revelstoke is a resort municipality. The Province lists Revelstoke as exempt from its principal residence rule (Province of BC, Principal residence requirement, September 21, 2026, read October 2026). That rule would apply only if council opted in (Revelstoke Mountaineer, Revelstoke can opt in to B.C.'s STR rule, read October 2026). The City has its own framework. In early 2024, whole-home rentals were allowed only in certain zones. About 17.5 percent of the housing stock was eligible (Revelstoke Mountaineer, STR Revelstoke town hall, read October 2026). The City ran public engagement on new options through February 13, 2026 (City of Revelstoke, STR engagement release, December 9, 2025, read October 2026). I couldn't confirm the final decision, so check the current rules with the City.</p>
<p>Outside the city, the regional district's Area B opted in to the provincial rule effective November 1, 2025. Short-term rentals there are limited to the host's home plus one suite or accessory unit (Columbia Shuswap Regional District, Area B Principal Residence Requirement, read October 2026). In short, a plan to buy a place only for vacation rental income may not be allowed. Lenders also ask what rent they can count. See the <a href="/airbnb-and-short-term-rental-mortgages/">short-term rental page</a>.</p>
<h3>Resort homes and strata</h3>
<p>Revelstoke Mountain Resort sells new homes. A December 2025 release listed 43 new condo residences starting at $549,000, plus townhomes and lots. It does not state the tenure (Revelstoke Mountain Resort, New Real Estate Opportunities at Revelstoke Mountain Resort, December 18, 2025, read October 2026). That is a developer's marketing figure. Lenders read strata papers, rental rules and fees closely. Send them to me early. The <a href="/condo-and-townhouse-mortgages/">condo and townhouse page</a> explains what a lender reviews, and the <a href="/presale-mortgages-bc/">presale page</a> covers new builds.</p>

<h2>Suites, carriage houses and zoning</h2>
<p>Revelstoke adopted a new zoning bylaw in 2025. Council approved changes that cut the minimum low-density lot size to 370 square metres. Carriage and garden suites may now exceed the height of the main home (City of Revelstoke, Council Highlights, March 25, 2025, read October 2026). Under the older bylaw, a suite could be up to 40 percent of the main home, or 90 square metres. I couldn't confirm the current limits. We also could not confirm how the City applies the province's small-scale multi-unit rules. Call the City before you plan a build.</p>
<p>For a lender, a suite counts only if it is legal and the rent is documented. An unpermitted unit usually counts for nothing. The <a href="/how-much-suite-income-will-a-lender-count/">suite income page</a> shows the two common methods.</p>

<h2>Flood, avalanche and wildfire</h2>
<p>A City flood study found the dikes would not overtop in a 200-year flood. A breach could still flood the Southside and Downie mill areas (Revelstoke Mountaineer, Report studies Illecillewaet River flooding, read October 2026). Highway 1 over Rogers Pass was closed for avalanche control on March 19, 2026 (CFJC Today, Highway 1 closed from Revelstoke to Golden, March 19, 2026, read October 2026). Wildfire alerts have reached rural areas near Trout Lake. A July 2024 alert covered Trout Lake, Ferguson, Five Mile and CM Galena (Emergency Info BC, Revelstoke evacuation information, July 2024, read October 2026). Insurers may ask extra questions about rural and treed homes. Get a quote before you remove conditions. A lender will want proof of coverage.</p>

<h2>Rural, manufactured and land questions</h2>
<p>Revelstoke and Electoral Area B follow different rules. About 43 percent of Area B homes were vacant or temporarily occupied in 2016 (Columbia Shuswap Regional District, Area B Housing Needs Assessment, March 2022, read October 2026). That report is dated, but it shows how many rural homes are second homes. Wells and septic systems are common outside town. I found no manufactured home parks or First Nation land with homes for sale near Revelstoke. If your purchase involves a manufactured home, the land decides the file. See the <a href="/mobile-home-mortgages-bc/">manufactured home page</a>. If it involves reserve or leased land, tell me at the start. I arrange those files through a lender that works on them, and the lender that fits depends on the land and your timing. See <a href="/first-nations-land-mortgages-bc/">First Nations land mortgages</a> and <a href="/leasehold-mortgages-bc/">leasehold mortgages</a>.</p>
<p>Revelstoke is not on the speculation and vacancy tax list (Province of BC, Taxable areas, December 8, 2025, read October 2026).</p>

<h2>Self-employed, private, construction and commercial mortgages in Revelstoke</h2>
<p>Rail, hydro and resort pay cover a lot of Revelstoke files. These four cover the business owners, the builders and the files that don't fit a bank.</p>
<h3>Self-employed mortgages in Revelstoke</h3>
<p>About 14.9 percent of Revelstoke workers were self-employed in the 2021 Census, or 745 people. Construction alone employed about 480. Small-business owners make up a large part of the workforce. A lender usually reads two years of tax returns, after expenses, and averages a big winter with a slow spring. If write-offs have cut your declared income, a few lenders offer other routes at a higher cost. The <a href="/self-employed-mortgage-bc/">self-employed hub</a> explains them, and trades can start with the <a href="/mortgage-for-contractors/">contractor page</a>.</p>
<h3>Private mortgages in Revelstoke</h3>
<p>A private loan here usually comes up for seasonal income too new to document, a rural property most lenders won't take, or a buyer closing before a sale elsewhere completes. It runs a year or two and costs more, and it needs a plan back to a regular lender. Any fee is shown in writing on BCFSA's Form 1A before you commit. See <a href="/private-mortgage-lending-bc/">private mortgage lending</a>.</p>
<h3>Building a carriage house or garden suite in Revelstoke</h3>
<p>An R1 lot in Revelstoke can hold up to four units, and since 2025 carriage and garden suites may be taller than the main home. Garden and carriage suites can't be used for short-term rentals. Building on a lot you own usually means a refinance, or a construction mortgage that pays out in stages. Confirm the current zoning with the City before you plan, and check flood and avalanche mapping for the lot. The <a href="/construction-and-self-build-mortgages-bc/">construction and self-build guide</a> explains the draws.</p>
<h3>Commercial mortgages in Revelstoke</h3>
<p>Accommodation and food services was Revelstoke's biggest industry in the 2021 Census, with about 910 workers. If you own a business and want to buy a shop, a restaurant property or a mixed-use building, I arrange <a href="/commercial-mortgages-bc/">commercial mortgages</a>. The lender reads the business and the building as well as you. On commercial files the borrower pays my fee, and it's written down before you sign.</p>

<h2>How I work with Revelstoke clients</h2>
<ol>
<li><strong>I ask how you are paid first.</strong> Rail pay, hydro contracts, resort pay, remote work or a business each point to different lenders.</li>
<li><strong>I check the property early.</strong> I ask about strata or freehold, covenants, any suite, the age of the home and hazard zones. In Revelstoke, a rental covenant or a hazard zone can change which lenders say yes, so I check before you write an offer.</li>
<li><strong>I put the choices in writing.</strong> Buying a Revelstoke condo, a home with a suite or a property with a covenant? The <a href="/lender-comparison-report/">Lender Comparison Report</a> shows which lenders accept it, plus each one's term, penalty method and portability.</li>
<li><strong>I check in every year.</strong> Through <a href="/mortgage-aftercare-program/">Resvick Aftercare</a>, I review your Revelstoke mortgage each year and call about six months before renewal. The <a href="/mortgage-renewal-bc/">renewal guide</a> shows why starting early gives you more choices.</li>
</ol>

${callout("What a mortgage broker costs", "<p>When the deal goes through an A lender, the lender pays me and you pay nothing for my work. Some Revelstoke files may need a B or private lender. Examples are a resale-capped home, new self-employed income or a unit with rental income. If a fee applies, you will see it in writing on BCFSA's Form 1A before you agree to anything.</p>")}

<p>Buyers here also compare other towns. The <a href="/mortgage-broker-kamloops/">Kamloops page</a> and the <a href="/mortgage-broker-kelowna/">Kelowna page</a> cover the two nearest large cities. The <a href="/mortgage-broker-whistler/">Whistler page</a> covers another resort market.</p>


<p>Before we talk, it can help to read the <a href="/first-time-home-buyer-bc/">first-time buyer guide</a> and the <a href="/mortgage-pre-approval-bc/">pre-approval guide</a>.</p>
${cityFacts("revelstoke")}
${nearbyCallout("revelstoke", callout)}

${cta({ title: "Talk to a broker who serves Revelstoke", text: "Book a 15-minute call. Share how you are paid, the kind of home you want and where you are moving from. You will leave knowing which lenders fit and what to line up first." })}
`;

export default {
  slug: "/mortgage-broker-revelstoke/",
  h1: "Mortgage broker in Revelstoke, BC: buying a home in the mountains",
  lede: "Buying a home in Revelstoke or moving to the mountains for rail, hydro, resort or remote work? I'm Joshua Resvick, with Xeva Mortgage LLP, and I serve the city from my Surrey office by phone and video. Shift and seasonal pay, resale-capped homes, strata and short-term rental rules, explained the way an underwriter reads them.",
  crumbs: [["Home", "/"], ["Serving Revelstoke", "/mortgage-broker-revelstoke/"]],
  nav: "/about-joshua-resvick/",
  body,
  schema: [schema],
  faqs: [
    { q: "Can I buy a home in Revelstoke before I move there?", a: "Often, yes. Many buyers get pre-approved by phone or video, then make an offer through a REALTOR®. Lenders look at your income, credit and down payment, not where you live today. Ask for a closing date that fits your move." },
    { q: "How does a lender count rail, hydro or resort pay?", a: "It depends on the lender and on how steady the hours are. A permanent job with a set schedule is read like most jobs. Seasonal and contract pay is often averaged over two years. I check lender rules for your pay type before you apply." },
    { q: "What is Revy Own, and can I get a mortgage on one of those homes?", a: "Revy Own is a planned program for local workers, with primary-residence use and capped resale prices. As of September 2025 the price, cap and number of homes were not set. A resale cap changes how a lender sees the home, so send the documents to me when they are available." },
    { q: "Can I use a Revelstoke home as an Airbnb?", a: "Only in limited cases. The City allows whole-home short-term rentals only in certain zones, and nearby Area B limits them to a principal residence. Rules were under review in 2026, so check the current bylaw. Lenders also ask what rent they can count." },
    { q: "Can a suite or carriage house help me qualify?", a: "It can, if the unit is legal and the rent is documented. Revelstoke rewrote its zoning in 2025 and allows carriage and garden suites in many residential zones. Call the City before you plan a build, because limits vary by lot and zone." },
    { q: "Do you help with resort condos and strata units?", a: "Yes. Lenders read strata documents, fees, rental rules and the building's history. Send the documents to me early. New resort condos may follow presale or new-build rules, so tell me whether the unit is new or a resale." }
  ]
};
