import { SITE, ratesStrip, cta, callout, businessSchema } from "../lib/site.mjs";
import { short } from "../lib/short.mjs";
import { censusTable } from "../lib/city-census.mjs";
import { nearbyCallout } from "../lib/nearby.mjs";
import { cityFacts } from "../lib/city-facts.mjs";

const schema = { ...businessSchema(), "@id": SITE.origin + "/mortgage-broker-chilliwack/#service", url: SITE.origin + "/mortgage-broker-chilliwack/", areaServed: [{ "@type": "City", name: "Chilliwack", containedInPlace: { "@type": "AdministrativeArea", name: "British Columbia" } }, { "@type": "AdministrativeArea", name: "Fraser Valley Regional District" }] };

const body = `
${short({
  answer: "I serve Chilliwack by phone and video from my Surrey office. Moving up from the Lower Mainland, farmland, flood rules, manufactured homes and Cultus Lake leases each change the file.",
  who: "Chilliwack buyers, Lower Mainland owners moving east, and anyone with an acreage, a suite or a leased cabin.",
  next: "Book a 15-minute call and describe the property you have in mind."
})}
<p>Chilliwack draws a few kinds of buyers. Some are first-time buyers who want a home they can afford. Some are Lower Mainland owners selling at a high price and buying with room to spare. Others want land, animals or a lake cabin. Each of those needs a different mortgage file.</p>
<p>I'm Joshua Resvick, a licensed mortgage broker with Xeva Mortgage LLP. I work with Chilliwack, Sardis and Vedder clients from my Surrey office, by phone and video, and have no Chilliwack branch. I was an underwriter for five years and have funded over 1,000 mortgages. <a href="/contact/">Book a 15-minute call</a> to start.</p>

${ratesStrip()}

<h2>Moving east with equity from the Lower Mainland</h2>
<p>A common Chilliwack story starts with a sale in Surrey, Burnaby or Vancouver. The proceeds become a bigger down payment here, often in an area such as Promontory, the Eastern Hillsides or Sardis. The mortgage that follows is usually smaller than the one you had, and sometimes there's none at all.</p>
<p>Two things trip people up. The first is timing. If the sale and the purchase don't close on the same day, you may need <a href="/bridge-financing/">bridge financing</a>. The second is the old mortgage. If you're two years into a fixed term, <a href="/porting-your-mortgage/">porting it</a> can avoid a penalty, but only if the dates and the lender's rules line up.</p>
<p>I check both before you list. If you're leaving a big home for a smaller one, the <a href="/downsizing-and-your-mortgage/">downsizing page</a> shows what you'll net from the sale.</p>
<p>Many buyers keep a job in the Lower Mainland and commute west. Lenders count your income wherever the employer is. What matters is how you're paid and how long you've been paid that way.</p>

<h2>Incomes in Chilliwack</h2>
<p>Chilliwack's median household income was $85,000 for 2020, and 17.8 percent of workers were self-employed. Construction, retail and health care were nearly tied as the three largest industries. (Statistics Canada, 2021 Census Profile, read October 2026). That is a high self-employed share for a city of this size. Many buyers here run a trade, a farm service or a small business. If this is you, two full years of tax returns and notices of assessment are the usual starting point.</p>
${censusTable("chilliwack")}

<h2>Farmland is most of the city</h2>
<p>The City of Chilliwack says agriculture accounts for 67 percent of its land base (City of Chilliwack, Agricultural Planning, read October 2026). That's why so many Chilliwack properties are acreages, hobby farms or houses on large lots next to working fields.</p>
<p>Lenders treat these differently from a city lot. Many limit how much land value they'll count. Most give farm buildings little or no lending value. Some decline when the property is mainly a business. If the land is in the Agricultural Land Reserve, what you can do with it is also limited. The City's online map shows whether a given lot is in the ALR.</p>
<p>The <a href="/farm-and-alr-mortgages-bc/">farm and ALR mortgage page</a> explains how lenders sort these files. Identify the property type with me before your offer is written, so the financing condition is realistic.</p>

<h2>Suites, coach houses and the flood line</h2>
<p>Chilliwack permits rental secondary suites in single detached homes across the city, regardless of the zone. New suites can't go below the flood construction level, and they need a building permit. Coach houses and garden suites go through a development permit first (City of Chilliwack, Secondary Suites, Coach Houses and Garden Suites, read October 2026).</p>
<p>The rules have also grown. After provincial changes, Council updated the zoning bylaw in June 2024. Single detached lots now allow at least one secondary suite. Larger lots can hold up to four units. That applies to single detached or duplex lots over 280 square metres, inside the urban growth boundary (City of Chilliwack, Small-Scale Multi-Unit Housing, read October 2026).</p>
<p>For a lender, a legal, permitted unit means a share of the rent can count toward qualifying. An unpermitted one usually can't. The <a href="/how-much-suite-income-will-a-lender-count/">suite income page</a> explains how the share is worked out. Confirm the current rules with the City before you rely on a unit being legal.</p>

<h2>Manufactured homes and Cultus Lake leases</h2>
<p>Chilliwack has manufactured homes in parks and on their own lots. A home on land you own is financed differently from a home in a park you rent a pad in. The <a href="/mobile-home-mortgages-bc/">mobile home mortgage page</a> covers the two routes: a home on land you own, and a home on a rented pad.</p>
<p>Cultus Lake is a different case. The land in Cultus Lake Park is leased, not owned. The park says its residential properties are held on 21-year leases, with about 480 residential leaseholders, and that buying one goes through a lease assignment process. The park lies outside the City's boundaries and is run by its own Park Board (Cultus Lake Park Board, read October 2026).</p>
<p>Lenders vary a great deal on leasehold property. Some won't lend on it. Others care how many years remain on the lease compared with the mortgage's amortization. Ask first, before you fall for a cabin. See my page on <a href="/leasehold-mortgages-bc/">leasehold mortgages</a> for the questions to ask.</p>

<h2>First homes, upgrades and renovations</h2>
<p>First-time buyers here can use the same programs as anyone in BC. The <a href="/first-time-buyer-programs-bc/">first-time buyer programs page</a> lists them. The <a href="/down-payment-guide-bc/">down payment guide</a> explains how much you need at each price.</p>
<p>If you're buying a home that needs work, a <a href="/purchase-plus-improvements/">purchase plus improvements mortgage</a> rolls the renovation into the same loan. The lender sets the value on the finished home, and holds back the funds until the work is done.</p>

<h2>Self-employed, refinance, construction and private mortgages in Chilliwack</h2>
<p>Moves from the Lower Mainland, farmland and flood rules already shape Chilliwack files. These four services come up often on top of that.</p>
<h3>Self-employed mortgages in Chilliwack</h3>
<p>About 17.8 percent of Chilliwack workers were self-employed in the 2021 Census, a high share for a city this size. Many buyers here run a trade, a farm service or a small business. A lender reads two years of tax returns, after expenses, and averages a strong year with a slow one. When write-offs pull the number down, a handful of lenders offer other programs, priced higher. My <a href="/self-employed-mortgage-bc/">self-employed mortgage guide</a> compares them.</p>
<h3>Refinancing a Chilliwack home</h3>
<p>A refinance can fund a suite or coach house, clear debt or release equity for a bigger lot. Most lenders cap it at 80 percent of the home's value, and on an acreage many count only part of the land and give farm buildings little value. Inside a term, start with the penalty, then the rate. The <a href="/refinance-mortgage-bc/">refinancing guide</a> walks through it.</p>
<h3>Building a coach house or garden suite in Chilliwack</h3>
<p>Chilliwack permits rental suites in single detached homes across the city, regardless of zone. Coach houses and garden suites go through a development permit first. Lots over 280 square metres inside the urban growth boundary can hold up to four units. Check the flood line before you design anything. That's usually a construction mortgage paid in draws, or a refinance for something smaller. The <a href="/construction-and-self-build-mortgages-bc/">construction guide</a> covers the draws, and the <a href="/secondary-suite-refinance/">suite refinance page</a> covers adding a unit.</p>
<h3>Private mortgages in Chilliwack</h3>
<p>Private lending here usually comes up in three cases. A manufactured home or leased cabin doesn't suit most lenders, an acreage appraises below the price, or a Lower Mainland sale hasn't closed yet. It's a bridge, not a home for the mortgage, so the exit matters most. BCFSA's Form 1A shows any fee up front. My <a href="/private-mortgage-lending-bc/">private mortgage guide</a> covers rates, terms and exits.</p>

<h2>What I do for Chilliwack clients</h2>
<ol>
<li><strong>Names the property type early.</strong> House, acreage, manufactured home or leased cabin. I tell you which lenders fit before you write an offer.</li>
<li><strong>Lines up the timing.</strong> If you're selling elsewhere, I map closing dates, the old mortgage and any bridge you might need.</li>
<li><strong>Writes the comparison down.</strong> The <a href="/lender-comparison-report/">Lender Comparison Report</a> shows rate, term, penalty method and privileges for each lender.</li>
<li><strong>Checks in later.</strong> <a href="/mortgage-aftercare-program/">Resvick Aftercare</a> adds a yearly review and a contact before your maturity date.</li>
</ol>

${callout("What you pay", "<p>Most Chilliwack files go to an A lender, where the lender pays me and you pay nothing for my work. Acreage and leasehold properties sometimes need a B or private lender. Any fee to you must be disclosed in writing on BCFSA's Form 1A before you commit.</p>")}

<h2>Buying, renewing and refinancing</h2>
<p><strong>Buyers</strong> should start with the <a href="/first-time-home-buyer-bc/">first-time home buyer guide</a>, even if this isn't your first home. It lists the steps in order. <strong>Self-employed owners</strong> will find the routes in the <a href="/self-employed-mortgage-bc/">self-employed mortgage hub</a>, which matters for farm and trades income.</p>
<p><strong>Renewing owners</strong> in Chilliwack should treat the letter as a first offer. The <a href="/mortgage-renewal-bc/">renewal guide</a> explains the timeline, the <a href="/mortgage-calculators/">calculators</a> run your figures, and the <a href="/mortgage-rates-bc/">BC mortgage rates hub</a> shows how a rate is set.</p>

<h2>Nearby</h2>
<p>I serve the whole Fraser Valley the same way. The <a href="/mortgage-broker-abbotsford/">Abbotsford page</a> covers the next city west, including acreage and Agricultural Land Reserve property. The <a href="/mortgage-broker-langley/">Langley page</a> covers the Township and the City of Langley. Nearby communities do not all share one local government, so bylaws can differ. The City runs a fire hall in Rosedale, so Rosedale looks to sit inside the City (City of Chilliwack, Fire Hall Locations, read October 2026). Confirm any single lot with the City. Agassiz is where the District of Kent has its office (District of Kent, Public Notice - Zoning Bylaw Amendment 1752, Jul 4, 2025, read October 2026). Popkum and Bridal Falls sit in Electoral Area D of the regional district (Fraser Valley Regional District, Electoral Area D, last updated September 22 2026, read October 2026). I serve all of them.</p>

<p>Some manufactured home parks in the area sit on First Nation land. Listings for one park show leases running to 2072. Ask for the lease before you make an offer. I arrange mortgages on reserve land, leased land and First Nation land through a lender that works on it. See <a href="/first-nations-land-mortgages-bc/">First Nations land mortgages</a>.</p>


${cityFacts("chilliwack")}
${nearbyCallout("chilliwack", callout)}

${cta({ title: "Talk to a broker who serves Chilliwack", text: "Book a 15-minute call. Tell me the property and what you're selling, if anything. You'll leave knowing which lenders fit and what to gather first." })}
`;

export default {
  slug: "/mortgage-broker-chilliwack/",
  h1: "Mortgage broker serving Chilliwack, BC",
  lede: "I'm Joshua Resvick, with Xeva Mortgage LLP, and I serve Chilliwack and the eastern Fraser Valley from my Surrey office by phone and video. Moving-up buyers, acreages, suites, manufactured homes and Cultus Lake leases, handled like an underwriter would.",
  crumbs: [["Home", "/"], ["Serving Chilliwack", "/mortgage-broker-chilliwack/"]],
  nav: "/about-joshua-resvick/",
  body,
  schema: [schema],
  faqs: [
    { q: "Do lenders treat acreage and farmland differently in Chilliwack?", a: "Often, yes. Many lenders limit how much land value they count, give farm buildings little lending value, and decline properties that are mainly a business. Land in the Agricultural Land Reserve has use limits too. Lenders that specialize in rural property exist. I identify the property type before your offer is written so the financing condition is realistic." },
    { q: "Can I get a mortgage on a cabin at Cultus Lake?", a: "Possibly, but not with every lender. The park's residential properties are leased, not owned, and lenders vary on leasehold property. Some decline it. Others look at how many years remain on the lease compared with the amortization. I check the lease and lender fit before you commit to an offer." },
    { q: "Can I add a suite to my Chilliwack house?", a: "In most single detached homes, yes, with a building permit. New suites cannot go below the flood construction level, and coach houses or garden suites need a development permit. Rules changed in 2024, so confirm the current ones with the City. Lenders usually count rent only from a legal, permitted suite." },
    { q: "I'm selling in the Lower Mainland and buying in Chilliwack. How do I handle the timing?", a: "If closing dates differ, bridge financing can cover the gap. If you have time left on a fixed term, porting the mortgage may avoid a penalty, though you must still qualify again. I map the dates, the old mortgage and the new purchase together before you list, so nothing surprises you." },
    { q: "Does my Vancouver job count if I live in Chilliwack?", a: "Yes. Lenders count income from your employer wherever it is, and where you live does not change that. What matters is how you are paid, how long you have been in the role, and whether it is a probation period. I check your pay structure against lender rules early." }
  ]
};
