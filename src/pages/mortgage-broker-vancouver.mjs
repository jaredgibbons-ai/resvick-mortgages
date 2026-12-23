import { short } from "../lib/short.mjs";
import { cta, callout } from "../lib/site.mjs";
import { cityServiceSchema, servesLine } from "../lib/city.mjs";
import { censusTable } from "../lib/city-census.mjs";
import { cityFacts } from "../lib/city-facts.mjs";

const slug = "/mortgage-broker-vancouver/";

const body = `
${short({ answer: "Most Vancouver mortgages are condo or townhouse mortgages, so the building's paperwork matters as much as yours. I serve the city online from my Surrey office and know how lenders read strata files, suites and multiplexes.", who: "Vancouver first-time condo buyers, owners renewing, move-up buyers and self-employed or tech-income borrowers.", next: "Book a 15-minute call, or see what a payment looks like on the <a href=\"/mortgage-calculators/\">calculators</a> first." })}
<h2>Mortgages in Vancouver are mostly condo and townhouse mortgages</h2>
<p>In Vancouver, the type of home shapes the mortgage talk before anyone mentions rates. For most buyers, the first home in the city is a strata unit. It might be a condo tower downtown or along Cambie and Broadway. It might be a low-rise in Kitsilano or Mount Pleasant, or a townhouse on the east side.</p>
<p>Detached houses exist in every neighbourhood. Since 2023, the City has let most former single-family lots hold more homes. A lot can have a suite, a laneway house, a duplex or a multiplex. That's why so many Vancouver houses come with a rental unit attached.</p>
<p>A lender reads each of those homes differently. Getting that right is the first job of a Vancouver mortgage broker.</p>
<p>I serve Vancouver from my office in Surrey, by phone, video and secure document upload. There is no Vancouver branch, and you never need to visit an office. Every step happens online, from the first call to the signed commitment. Your lawyer or notary handles the signing where you live.</p>

<h2>Incomes in Vancouver</h2>
<p>The 2021 Census puts Vancouver's median household income at $82,000 for 2020. About 17.7 percent of the city's workers were self-employed, which is one of the higher shares in Metro Vancouver. The three biggest industries were professional, scientific and technical services, health care, and retail. (Statistics Canada, 2021 Census Profile, read October 2026). Consultants, designers and small business owners are a large part of the city. If you work for yourself, lenders usually ask for two years of tax returns and notices of assessment. My page on the <a href="/self-employed-mortgage-bc/">self-employed mortgage</a> shows how that income is counted.</p>
${censusTable("vancouver")}

<h2>How lenders read a Vancouver strata purchase</h2>
<p>A condo mortgage gets approved on two files: yours and the building's. Your file is your income, credit, down payment and debts.</p>
<p>The building's file is the strata paperwork. That includes the depreciation report, the Form B, the bylaws and the reserve fund. It also includes the minutes and any special levies, whether proposed or already approved.</p>
<p>Lenders care because these change the risk. A thin reserve fund, a coming levy or a legal fight makes the loan riskier. A few lenders won't lend in certain buildings at all.</p>
<p>Three Vancouver points come up often.</p>
<ul>
<li><strong>Strata fees count against you.</strong> Lenders add part of the monthly fee, commonly half, to your housing costs. A high-fee building lowers what you qualify for. That's why two units at the same price can get different approvals.</li>
<li><strong>Leasehold and co-op units are a smaller market.</strong> Some land, including parts of the waterfront and the area near the university, is leasehold, not freehold. Fewer lenders finance leasehold, and the years left on the lease matter. Co-op housing is financed differently again. Know what you're buying before you write an offer. My page on <a href="/leasehold-mortgages-bc/">leasehold mortgages</a> explains what lenders ask.</li>
<li><strong>Presales are financed at completion.</strong> Vancouver has a steady presale market. Your mortgage is approved near the completion date, not when you sign. That can be years after the deposit. The <a href="/presale-mortgages-bc/">presale mortgages guide</a> explains the timing and the deposit rules.</li>
</ul>

<h2>Houses with suites, laneways and multiplexes</h2>
<p>A Vancouver house often has a basement suite or a laneway house. Buyers want to know how much of that rent a lender will count. The honest answer is that it depends on the lender.</p>
<p>Some add part of the rent to your income. Some subtract it from your housing costs. The share varies. CMHC's rules for an owner-occupied two-unit home set the upper limit. The <a href="/how-much-suite-income-will-a-lender-count/">suite income page</a> walks through both methods with an example.</p>
<p>Multiplexes are newer. Since the City's 2023 zoning change, a single-family lot in most neighbourhoods can be rebuilt into several units.</p>
<p>Financing a multiplex isn't the same as financing a house. A lender wants to know if the units are stratified and how many there are. It wants to know if you'll live in one and if the rent is documented.</p>
<p>Four units or fewer, with you living in one, counts as residential lending. More than that, or a pure investment, moves toward commercial or specialty loans. Have this conversation before you sign a contract, not after.</p>

<h2>Two Vancouver taxes that affect the plan</h2>
<p>Vancouver homeowners file an Empty Homes Tax declaration every year. For the 2025 reference year, the tax is 3 percent of assessed value on a home that is empty or deemed empty. The declaration was due February 3, 2026 (City of Vancouver).</p>
<p>A home you live in isn't the target. But it matters if you buy a second unit or keep a condo while you travel. It also matters if you hold a home between buying and renovating.</p>
<p>Vancouver is also inside the area covered by BC's speculation and vacancy tax. That tax has its own yearly declaration (Province of BC, taxable areas list updated December 2025).</p>
<p>Short-term rental plans need the same care. In BC towns over 10,000 people, the Province limits short-term rentals to the host's own home plus one suite or extra unit on the same property. Vancouver also requires a short-term rental business licence. It treats any rental under 90 days as short-term (City of Vancouver, rules updated 2024 and 2025).</p>
<p>If your plan depends on nightly rental income, a lender usually won't count it. The <a href="/airbnb-and-short-term-rental-mortgages/">short-term rental mortgage page</a> explains why.</p>

<h2>Who I help in Vancouver</h2>
<p>The Vancouver files on my desk fall into a few groups. Each has its own page on this site.</p>
<ul>
<li><strong>First-time buyers</strong> putting a smaller down payment on a first condo. They're stacking the FHSA and Home Buyers' Plan. They're checking whether the price sits under the first-time buyer threshold for property transfer tax. Start with the <a href="/first-time-home-buyer-bc/">first-time home buyer guide</a>.</li>
<li><strong>Owners renewing</strong> as their first five-year term ends. They want to compare the renewal letter with a switch. The <a href="/mortgage-renewal-bc/">mortgage renewal guide</a> covers the timing and the stress-test exemption on straight switches.</li>
<li><strong>Self-employed and tech-income borrowers.</strong> That includes people paid partly in stock, contractors on back-to-back agreements and incorporated professionals. The <a href="/self-employed-mortgage-bc/">self-employed mortgage hub</a> explains how different lenders read that income.</li>
<li><strong>Move-up buyers</strong> selling a condo to buy a house. They need the sale and purchase to line up. That often means bridge financing or a ported mortgage in between.</li>
</ul>

<h2>Rates, and what to compare beyond them</h2>
<p>Vancouver buyers see more rate ads than almost anyone in Canada. The lowest number is rarely the whole story.</p>
<p>Your rate depends on your down payment and the property type. It also depends on whether the mortgage is insured, insurable or uninsured. So a condo with 10 percent down and a house with 35 percent down get different prices at the same lender on the same day.</p>
<p>The <a href="/mortgage-rates-vancouver/">Vancouver mortgage rates page</a> adds that local context. The <a href="/mortgage-rates-bc/">BC rates hub</a> explains how a rate is set in the first place.</p>
<p>In Vancouver's condo market, selling within five years is common. If that might be you, the penalty to leave matters as much as the rate. So do prepayment privileges and portability.</p>

<h2>Self-employed, construction, private and commercial mortgages in Vancouver</h2>
<p>Most Vancouver files are condos and townhouses. These four services cover the owners, builders and investors behind the rest.</p>
<h3>Self-employed mortgages in Vancouver</h3>
<p>About 17.7 percent of Vancouver workers were self-employed in the 2021 Census, one of the higher shares in Metro Vancouver. Contractors, consultants and incorporated professionals are read through two years of tax returns, after expenses. Write-offs lower the figure lenders use. Other routes exist, but they cost more. The <a href="/self-employed-mortgage-bc/">self-employed hub</a> explains them, and the <a href="/mortgages-for-tech-workers/">tech workers page</a> covers stock and contract pay.</p>
<h3>Building a laneway house or multiplex in Vancouver</h3>
<p>A Vancouver detached house can have one secondary suite plus a laneway house. On an R1-1 lot, the City's schedule allows a multiplex of up to six units. A laneway house or a small build usually means a construction mortgage paid out in stages, or a refinance. A bigger multiplex built to rent moves toward commercial or specialty lending. The <a href="/construction-and-self-build-mortgages-bc/">construction and self-build guide</a> and the <a href="/secondary-suite-refinance/">secondary suite refinance page</a> explain the options.</p>
<h3>Private mortgages in Vancouver</h3>
<p>Private lending here usually comes up for a leasehold or co-op unit few lenders take, a buyer closing before a sale completes, or income too new to document. Rates are higher and terms short, so the way back to a bank is part of the plan. Any fee is shown to you in writing up front. Read <a href="/private-mortgage-lending-bc/">how private mortgages work</a> before you sign one.</p>
<h3>Commercial mortgages in Vancouver</h3>
<p>If you want to buy your business premises, a storefront with homes above or a rental building, I arrange <a href="/commercial-mortgages-bc/">commercial mortgages</a>. A commercial lender reads the property's income and the business as well as you, and usually wants more down than a home loan. On a commercial file the borrower pays my fee, and it's written down before you sign.</p>

<h2>What working together looks like</h2>
<ol>
<li><strong>A 15-minute call.</strong> Your goals, numbers and timeline. You get an honest first read on what's realistic in the part of the city you want.</li>
<li><strong>A plan with dates.</strong> For a purchase, I work back from your subject-removal and completion dates. For a renewal, I work back from your maturity date.</li>
<li><strong>A written Lender Comparison Report.</strong> Real lender options side by side: rate, term, penalty method, prepayment room and portability. The choice is yours, and you make it with the facts in front of you.</li>
<li><strong>Aftercare.</strong> After funding, <a href="/mortgage-aftercare-program/">Resvick Aftercare</a> keeps your mortgage under review. You'll hear from me about six months before your renewal.</li>
</ol>
<p>With a mainstream lender, the lender pays the broker, and you pay nothing for the service. Fees come up only on some B-lender, private and commercial files. BC rules require written disclosure before you commit. The <a href="/how-mortgage-brokers-get-paid/">page on how brokers are paid</a> explains it fully.</p>

<h2>Run the numbers before you view</h2>
<p>The <a href="/mortgage-calculators/">calculators</a> answer the questions Vancouver buyers ask first. What's the payment with the CMHC premium included? How much can an income carry once strata fees are added? What cash do you need on completion, with property transfer tax? Every result shows right away, with no email needed.</p>

${cityFacts("vancouver")}
${callout("Nearby", `<p>I also serve <a href="/mortgage-broker-burnaby/">Burnaby</a> and <a href="/mortgage-broker-richmond/">Richmond</a>, plus buyers across Metro Vancouver and the rest of BC. The Google Business Profile for Resvick Mortgages shows the Surrey office and the BC-wide service area. Reviews from Vancouver clients help the next buyer find the same help.</p>`)}

<p>If you own a business in Vancouver and want to buy its premises, I also arrange <a href="/commercial-mortgages-bc/">commercial mortgages</a> as well.</p>


${cta({ title: "A condo, a townhouse or a house with a suite?", text: "Book a 15-minute call. You'll leave knowing what's realistic for the type of home you want and what to do first." })}
<p>Questions that don't fit a form are welcome on the <a href="/contact/">contact page</a>.</p>
`;

export default {
  slug,
  h1: "Mortgage broker serving Vancouver, BC",
  lede: "Condos, townhouses, houses with suites and the city's newer multiplexes, each read differently by lenders. I serve Vancouver buyers and renewers online from my Surrey office.",
  crumbs: [["Home", "/"], ["Vancouver", slug]],
  nav: "/about-joshua-resvick/",
  body,
  schema: [cityServiceSchema(slug, "Vancouver")],
  faqs: [
    { q: "Do I need to meet a Vancouver mortgage broker in person?", a: "No. I work with Vancouver clients by phone, video and secure document upload, and the signing happens with your own lawyer or notary in the city. My office is in Surrey, and I serve every part of BC the same way, so there is no trade-off in service for living across the bridge." },
    { q: "Will a lender count my basement suite or laneway rent in Vancouver?", a: "Usually some of it, and the share depends on the lender. Some add a portion of the rent to your income, others subtract it from your housing costs, and the suite needs documentation such as a lease or bank deposits. Short-term rental income is generally not counted. The suite income page explains both methods with worked figures." },
    { q: "Why does my Vancouver condo approval differ from my friend's at the same price?", a: "Strata fees are the usual reason. Lenders add a share of the monthly fee to your housing costs, so a building with high fees reduces what you qualify for. The building's own documents also matter: a weak contingency reserve or a pending special levy can change which lenders will approve the unit at all." },
    { q: "Does the Empty Homes Tax affect my mortgage?", a: "Not the approval itself, but it affects the plan. Every Vancouver homeowner declares annually, and a property deemed empty is taxed at 3 percent of assessed value for the 2025 reference year. If you are keeping a condo after buying a house, or holding a unit during a renovation, build the declaration and any tax into the budget." },
    { q: "How early should I talk to a broker before buying in Vancouver?", a: "Before you view homes. Knowing your real purchasing power and your cash-to-close changes which buildings and which neighbourhoods make sense, and a proper pre-approval with a rate hold gives you a firm basis for an offer. In a market where subject-free offers are common, that preparation is what makes a careful offer possible." }
  ]
};
