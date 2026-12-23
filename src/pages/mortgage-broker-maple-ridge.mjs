import { SITE, ratesStrip, cta, callout, businessSchema } from "../lib/site.mjs";
import { short } from "../lib/short.mjs";
import { censusTable } from "../lib/city-census.mjs";
import { nearbyCallout } from "../lib/nearby.mjs";
import { cityFacts } from "../lib/city-facts.mjs";

const schema = { ...businessSchema(), "@id": SITE.origin + "/mortgage-broker-maple-ridge/#service", url: SITE.origin + "/mortgage-broker-maple-ridge/", areaServed: [{ "@type": "City", name: "Maple Ridge", containedInPlace: { "@type": "AdministrativeArea", name: "British Columbia" } }, { "@type": "City", name: "Pitt Meadows", containedInPlace: { "@type": "AdministrativeArea", name: "British Columbia" } }] };

const body = `
${short({
  answer: "I serve Maple Ridge and Pitt Meadows by phone and video from my Surrey office. The city has commuter townhomes, homes with suites and rural acreage. Each one is financed a little differently.",
  who: "Maple Ridge and Pitt Meadows buyers, renewers and refinancers, especially with a suite, an acreage or a Vancouver commute.",
  next: "Book a 15-minute call and tell me which kind of home you have in mind."
})}
<p>Maple Ridge sits between the Fraser River and the Golden Ears mountains. It is one city, but it holds several separate housing markets. Haney is the downtown and the main bus hub. Albion and Silver Valley are growing neighbourhoods. Farther east, Whonnock and Ruskin have larger lots and country properties.</p>
<p>I'm Joshua Resvick, a licensed mortgage broker with Xeva Mortgage LLP, and a former underwriter. I work with Maple Ridge and Pitt Meadows buyers and owners from my Surrey office, by phone, video and secure uploads. There is no local branch. Over 1,000 mortgages have been funded through me. To start, <a href="/contact/">book a 15-minute call</a>.</p>

${ratesStrip()}

<h2>Start with the kind of home</h2>
<p>In Maple Ridge, the type of home often matters more than the neighbourhood. A condo, a house with a suite and a five-acre lot are three different files. Lenders read each one with different rules, so it pays to know which you are buying before you write an offer.</p>
<h3>The commuter</h3>
<p>Many buyers here work somewhere else in Metro Vancouver. The West Coast Express runs weekday commuter trains to downtown Vancouver, with a stop at Port Haney. Check the current timetable before you plan around it.</p>
<p>Lenders don't price a commute. They look at your income, your debts, your credit and your down payment. What matters is how you are paid. Salary, hourly pay with overtime, commission and self-employment are all read differently. If you run a business, the <a href="/self-employed-mortgage-bc/">self-employed mortgage hub</a> explains the routes.</p>
<h3>The new-home buyer</h3>
<p>Newer homes and presales are common in the city's growing areas. Some homes are finished. Others are presales that complete a year or more after you sign. A presale needs a different plan for the rate hold and the final approval. The <a href="/presale-mortgages-bc/">presale mortgage guide</a> walks through it. A <a href="/mortgage-pre-approval-bc/">real pre-approval</a> should come before you sign anything.</p>

<h2>Incomes in Maple Ridge</h2>
<p>Maple Ridge's median household income was $105,000 for 2020, and 15.5 percent of workers were self-employed. Construction was the largest industry, ahead of retail and health care. (Statistics Canada, 2021 Census Profile, read October 2026). Construction work can mean contract jobs or a one-person company, with income that moves through the year. A lender will look at two years of tax returns for that kind of file. The longer you have been doing the same work, the easier the file is to place.</p>
${censusTable("maple-ridge")}

<h2>Suites in Maple Ridge: what the City says and what lenders ask</h2>
<p>A legal suite can help you qualify. An illegal one can cause problems. So check the rules before you count on the rent.</p>
<p>The City of Maple Ridge allows one secondary suite per lot, inside the same building as a single detached house. The suite can't be larger than 40 percent of the building's floor area. It needs a building permit, and it can't be in the floodplain area. If both an upper floor and a suite are rented, the property also needs a business licence. (City of Maple Ridge, Secondary Suites page, updated February 4, 2026, read October 2026.)</p>
<p>The City has also widened what is allowed on many urban lots. Lots in the Urban Area on city water and sewer can often hold more than one extra unit, including a detached unit such as a coach house. Limits depend on lot size, servicing and natural hazards. Parking and an engineering review apply. (City of Maple Ridge, Small-Scale, Multi-Unit Housing page, updated June 5, 2026, read October 2026.) Always confirm a specific lot with the City before you buy.</p>
<p>For a lender, the question is simple. Is the suite permitted, and is the rent documented? A permitted suite lets many lenders count part of the rent. An unpermitted one usually can't be counted at all. The <a href="/how-much-suite-income-will-a-lender-count/">suite income page</a> explains the two methods. If you already own the home, the <a href="/secondary-suite-refinance/">secondary suite refinance page</a> covers borrowing to build one.</p>

<h2>Acreage and rural lots: Whonnock, Ruskin and the ALR</h2>
<p>Maple Ridge still has working farmland. The Agricultural Land Reserve covers 3,782 hectares, about 15 percent of the city. The City names blueberries, dairy, nurseries and greenhouses among its main farm products. (City of Maple Ridge, Rich Agricultural Land page, read October 2026.)</p>
<p>That matters when you are buying a country property. Land in the reserve has its own rules about what can be built and used. A lender cares about the same things you should. Is the property mainly a home or mainly a business? How much of the value is land? Do the well and septic system work?</p>
<p>Many residential lenders limit how much land value they will count, and some decline farm buildings. Others, including some B lenders, are more flexible. The <a href="/farm-and-alr-mortgages-bc/">farm and ALR mortgage page</a> explains the property types. If you plan to renovate after you buy, the <a href="/purchase-plus-improvements/">purchase plus improvements page</a> shows how the money can be added to the mortgage.</p>

<h2>Construction, private, self-employed and refinance mortgages in Maple Ridge</h2>
<p>Commuter townhomes, homes with suites and rural acreage make up most Maple Ridge files. These four services come up often too.</p>
<h3>Construction mortgages in Maple Ridge</h3>
<p>Maple Ridge has allowed detached garden suites since 2008. Urban lots on city water and sewer can often hold more than one extra unit now, including a coach house. Builds are funded in stages, and the lender inspects before each draw. On a rural lot, the well, the septic and the ALR all change the file. See <a href="/construction-and-self-build-mortgages-bc/">how construction mortgages pay out</a>.</p>
<h3>Private mortgages in Maple Ridge</h3>
<p>Private lending here tends to come up in three cases. An acreage isn't valued fully, a buyer closes before a sale completes, or debts need clearing while credit recovers. Rates are higher and terms short, so the way back to a bank is part of the plan. The BCFSA Form 1A lists any fee before you agree. <a href="/private-mortgage-lending-bc/">Private mortgage lending</a> covers the details.</p>
<h3>Self-employed mortgages in Maple Ridge</h3>
<p>Construction was Maple Ridge's largest industry in the 2021 Census, and 15.5 percent of workers were self-employed. A lender reads two years of tax returns, after expenses, and averages a busy year with a slow one. Heavy write-offs shrink the income a lender sees, and some lenders have other routes, at a cost. The <a href="/self-employed-mortgage-bc/">self-employed hub</a> and the <a href="/mortgage-for-contractors/">contractor page</a> explain them.</p>
<h3>Refinancing a Maple Ridge home</h3>
<p>A refinance can pay for a suite, clear debt or release equity for a move. Most lenders cap it at 80 percent of the home's value, and on acreage some lenders count only part of the land. If you're mid-term, the penalty comes first. The <a href="/refinance-mortgage-bc/">refinancing guide</a> walks through it, and the <a href="/secondary-suite-refinance/">secondary suite refinance page</a> covers borrowing to add a unit.</p>

<h2>What I do for Maple Ridge clients</h2>
<ol>
<li><strong>Sorts out the property type first.</strong> Before the offer, I check whether the home is a plain residence, has a suite or sits on land that changes the lending rules.</li>
<li><strong>Sets lenders out in writing.</strong> A <a href="/lender-comparison-report/">Lender Comparison Report</a> shows rate, term, penalty method, prepayment privileges and portability for each option side by side.</li>
<li><strong>Carries the file through.</strong> Documents move by secure link, and updates go to you and your REALTOR® at each step.</li>
<li><strong>Stays in view later.</strong> <a href="/mortgage-aftercare-program/">Resvick Aftercare</a> adds a yearly review and a check-in around six months ahead of maturity, so a renewal gets compared properly.</li>
</ol>

${callout("What you pay", "<p>When a Maple Ridge file fits an A lender, which most do, the lender pays me and you pay nothing for the service. Acreage or unusual-income files can need a B or private lender. In that case BCFSA's Form 1A shows any fee to you in writing before you commit.</p>")}

<h2>Buying, renewing and refinancing in Maple Ridge</h2>
<p><strong>First-time buyers</strong> in Maple Ridge can use every BC program: the transfer tax exemption, the First Home Savings Account, the Home Buyers' Plan and the new-home GST rebate. The <a href="/first-time-home-buyer-bc/">first-time buyer guide</a> shows the order to use them in.</p>
<p><strong>Renewals</strong> start about four months out. The <a href="/mortgage-renewal-bc/">renewal guide</a> has the timeline, and the <a href="/mortgage-calculators/">mortgage calculators</a> include a <a href="/mortgage-calculators/#renewal">renewal tool</a> for your own figures.</p>
<p><strong>Refinancing</strong> for a renovation, a suite or debt starts with break-even math. The <a href="/refinance-mortgage-bc/">refinance guide</a> explains how. If you only need a smaller amount and don't want to touch your first mortgage, the <a href="/second-mortgage-bc/">second mortgage page</a> covers that route and what it costs. How your rate is set is on the <a href="/mortgage-rates-bc/">BC mortgage rates hub</a>.</p>

<h2>Pitt Meadows and nearby</h2>
<p>Pitt Meadows is next door. The two communities are linked by Highway 7 and Dewdney Trunk Road, and many buyers look at both. I serve Pitt Meadows the same way, with the same lenders and the same written comparison.</p>
<p>The <a href="/mortgage-broker-coquitlam/">Coquitlam page</a> covers the Tri-Cities side of the commute. The <a href="/mortgage-broker-langley/">Langley page</a> covers the other side of the Golden Ears Bridge, including acreage. To start, use the <a href="/contact/">contact page</a>, which has the phone number, the email and what to have ready.</p>


${cityFacts("maple-ridge")}
${nearbyCallout("maple-ridge", callout)}

${cta({ title: "Talk to a broker who serves Maple Ridge", text: "Book a 15-minute call. Tell me what you're buying and how you're paid. You'll leave knowing how a lender will read it and what to gather first." })}
`;

export default {
  slug: "/mortgage-broker-maple-ridge/",
  h1: "Mortgage broker serving Maple Ridge and Pitt Meadows, BC",
  lede: "I'm Joshua Resvick, with Xeva Mortgage LLP, and I serve Maple Ridge and Pitt Meadows from my Surrey office by phone and video. Suites, acreage, new homes and commuter files, read the way an underwriter reads them.",
  crumbs: [["Home", "/"], ["Serving Maple Ridge", "/mortgage-broker-maple-ridge/"]],
  nav: "/about-joshua-resvick/",
  body,
  schema: [schema],
  faqs: [
    { q: "Can I get a mortgage on a Maple Ridge home with a basement suite?", a: "Yes. If the suite is permitted under City of Maple Ridge rules, with a building permit and a location outside the floodplain, many lenders count a share of documented rent. An unpermitted suite usually can't be counted. The share and the method vary by lender, so I run both methods on your numbers." },
    { q: "Does a long commute to Vancouver affect my mortgage approval?", a: "Not directly. Lenders assess your income, debts, credit and down payment, not your drive time. Your own budget should include commuting costs, though. What can matter is how you are paid, since salary, overtime, commission and self-employed income are each read differently. I match the lender to your pay type." },
    { q: "Can I finance an acreage in Whonnock or Ruskin?", a: "Often, but not with every lender. Many residential lenders limit the land value they count, give farm buildings little or no value and want proof the well and septic work. Land in the Agricultural Land Reserve adds rules. Identify the property type with me before the offer is written." },
    { q: "Do you serve Pitt Meadows as well as Maple Ridge?", a: "Yes. I serve Pitt Meadows exactly as I serve Maple Ridge, by phone, video and secure document exchange. The two communities are close, and many buyers shop in both. BC lenders and rules are provincial, so the broker's location doesn't change your options." },
    { q: "Do I have to travel to Surrey to work with you?", a: "No. Most files are done by phone, video and secure document exchange, and your appraiser and lawyer are local to you. If you'd rather meet in person, ask on the first call. My office is in Surrey, and there's no Maple Ridge branch." }
  ]
};
