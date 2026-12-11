import { cta, callout } from "../lib/site.mjs";
import { bocDates } from "../lib/boc-dates.mjs";
import { short } from "../lib/short.mjs";

// Early preview, written December 11, 2026, two days after the December hike.
// Update before January 27: Nov CPI (Dec 14), Dec jobs (Jan 8), BOS/CSCE and Dec CPI (Jan 18), then a final pre-decision pass.
const body = `
<p class="small"><strong>Last updated December 11, 2026.</strong> This is an early look. I update it as each piece of data lands before January 27.</p>
${short({
  answer: "The Bank of Canada's first rate decision of 2027 is on Wednesday, January 27, at 9:45 a.m. Eastern, with a new Monetary Policy Report. The policy rate is 2.75 percent after two increases in a row. Many economists expect a pause, but some expect more increases early in 2027.",
  who: "You have a variable-rate mortgage or a line of credit, you renew before mid-2027, or you're buying this spring with a rate hold.",
  next: "Mark the dates below, find out which kind of variable mortgage you have, and check when your renewal rate hold could start."
})}
<h2>The date, and where things stand</h2>
<p>The Bank of Canada announces its next policy rate decision on Wednesday, January 27, 2027, at 9:45 a.m. Eastern. That's 6:45 a.m. in BC. It's the first of eight scheduled decisions in 2027, and it comes with a new Monetary Policy Report (Bank of Canada, 2027 schedule, July 2026).</p>
<p>The policy rate is 2.75 percent. The Bank raised it by a quarter point on October 28 and again on December 9, 2026. The big banks moved their prime rate to 4.95 percent the next day. My <a href="/guides/bank-of-canada-december-2026/">December decision post</a> covers what the Bank said and what it meant for each kind of mortgage.</p>
<p>There are seven weeks between the two decisions, which is longer than usual. A lot of data lands in that gap. This post sets out what the Bank is watching, the dates that matter, what forecasters expect so far, and what to do before January 27.</p>

<h2>What the Bank said it's watching</h2>
<p>The Bank's worry is no longer energy prices on their own. It's whether higher costs spread into everything else.</p>
<p>At his December 9 press conference, Governor Tiff Macklem said costs have been building, and the Bank doesn't "want them to feed through to consumer prices more broadly." He said the timing and size of that pass-through are still unclear. He listed the pressures: the global energy shock, U.S. tariffs, a weaker Canadian dollar and heavy demand from the build-out of artificial intelligence (The Canadian Press, December 9, 2026).</p>
<p>He didn't signal what comes next. The rate path will be guided by "the implications of incoming economic data," he said. He also said the Bank's Governing Council had discussed holding in December, but there was a clear consensus to raise (The Canadian Press, December 9, 2026).</p>
<p>The Bank's own forecast sets the bar. In October it projected inflation near 3 percent through much of 2027. It expected a return close to 2 percent by the middle of 2028 (Bank of Canada, Monetary Policy Report, October 2026). The January report will update that forecast. It's also the first report under the renewed inflation-targeting agreement, which runs from January 2027 to December 2031 (Bank of Canada, monetary policy framework renewal, 2026).</p>

<h2>The dates that will shape January 27</h2>
<p>Here's what's scheduled between now and the decision. Each one can move expectations, and fixed mortgage rates with them.</p>
<div class="table-wrap"><table>
<caption>Data releases before the January 27, 2027 decision</caption>
<thead><tr><th scope="col">Date</th><th scope="col">Release</th><th scope="col">Why it matters</th></tr></thead>
<tbody>
<tr><th scope="row">Monday, December 14, 2026</th><td>Consumer Price Index, November</td><td>The first inflation reading after the December hike</td></tr>
<tr><th scope="row">Late December 2026</th><td>Bank of Canada summary of deliberations</td><td>How the hike-or-hold debate went inside the Bank</td></tr>
<tr><th scope="row">Wednesday, December 23, 2026</th><td>GDP by industry, October</td><td>Whether growth slowed as the Bank expected</td></tr>
<tr><th scope="row">Friday, January 8, 2027</th><td>Labour Force Survey, December</td><td>Jobs and the unemployment rate, near 6.5 percent</td></tr>
<tr><th scope="row">Monday, January 18, 2027</th><td>Business Outlook Survey and Survey of Consumer Expectations</td><td>Whether businesses plan to raise prices, and what households expect</td></tr>
<tr><th scope="row">Monday, January 18, 2027</th><td>Consumer Price Index, December</td><td>The last inflation reading before the decision</td></tr>
<tr><th scope="row">Wednesday, January 27, 2027</th><td>Rate decision and Monetary Policy Report</td><td>The decision, with new forecasts</td></tr>
</tbody></table></div>
<p class="small">Sources: Statistics Canada, 2026 release dates, and Bank of Canada, 2027 schedule, both read December 2026. The Bank usually publishes its summary of deliberations about two weeks after a decision. Dates can change.</p>
<p>The two releases on January 18 matter most. The business survey shows whether firms plan to pass on higher costs, which is the exact risk the Governor named. The December inflation figure comes the same day.</p>

<h2>What forecasters expect so far</h2>
<p>Right after the December decision, most economists leaned toward a pause in January. Not all of them did.</p>
<ul>
<li><strong>A pause.</strong> Andrew Grantham at CIBC said the bar for more increases is now higher. CIBC expects a hold on January 27, as long as inflation data shows less cost pass-through than the Bank fears. Tony Stillo at Oxford Economics expects the Bank to hold for an extended period. In TD's base case, Andrew Hencic expects the Bank to stay on hold from here. He noted that trade or energy news could change that (The Canadian Press, December 9, 2026).</li>
<li><strong>More increases.</strong> RBC's base case is another half point of increases in the first half of 2027. That would take the policy rate to 3.25 percent, the top of the range the Bank calls neutral (RBC Economics, December 9, 2026).</li>
<li><strong>Markets.</strong> After the decision, market pricing put the odds of a January hold at about 76 percent (LSEG data, via The Canadian Press, December 9, 2026).</li>
</ul>
<p>Forecasts this far out change often. I'll update this section as the data comes in. I won't guess the outcome myself. What helps more is knowing what each outcome means for you.</p>

<h2>If the Bank holds at 2.75 percent</h2>
<p>A hold leaves prime at 4.95 percent. Variable payments and line of credit rates stay where they are.</p>
<p>The wording will matter. If the Bank says more increases may be needed, markets will keep pricing a chance of one later in 2027, and fixed rates can stay firm. If it sounds more settled, bond yields may ease, and fixed rates can follow. Either way, a hold is not a cut. Nothing the Bank has said points to lower rates soon.</p>

<h2>If the Bank raises to 3.00 percent</h2>
<p>A third quarter-point increase would take the policy rate to 3.00 percent. In recent years the big banks have moved prime by the same amount within a day. If they do that again, prime would go from 4.95 to 5.20 percent.</p>
<ul>
<li><strong>Adjustable-rate mortgage.</strong> Your payment rises after your lender reprices. On a $500,000 balance with 22 years left, a quarter point adds roughly $65 to $70 a month. That's an example from this site's payment engine. Your lender's notice is what counts.</li>
<li><strong>Variable with a fixed payment.</strong> Your payment stays the same, but less of it goes to the balance. After three increases, ask where your trigger rate sits.</li>
<li><strong>Fixed-rate mortgage.</strong> Nothing changes until your term ends.</li>
<li><strong>Line of credit or HELOC.</strong> Most are tied to prime, so the rate rises the day prime does.</li>
</ul>

<h2>What to do before January 27</h2>
<ul>
<li><strong>Renewing between February and May 2027?</strong> Most lenders will hold a renewal rate about 120 days before maturity. Find your date, then ask your lender and others for written offers. The <a href="/early-mortgage-renewal/">early renewal guide</a> explains when locking early helps. Many uninsured borrowers can also switch lenders at renewal with no new stress test.</li>
<li><strong>Buying this spring?</strong> Get pre-approved now, so a rate is held while you shop. Ask how long the hold lasts and whether you'd get a lower rate if rates fall. The <a href="/mortgage-rate-hold/">rate hold guide</a> covers both.</li>
<li><strong>On a fixed-payment variable?</strong> Ask your lender for your trigger rate, and think about raising your payment to keep your amortization on track.</li>
<li><strong>Thinking of locking in?</strong> Most variable mortgages convert to a fixed term with no penalty, at the lender's current fixed rate. The <a href="/fixed-vs-variable-mortgage/">fixed vs variable guide</a> sets out the trade-off.</li>
<li><strong>Don't break a fixed mortgage over one decision.</strong> The penalty can be large, as the <a href="/interest-rate-differential/">IRD guide</a> explains.</li>
<li><strong>Run your own numbers.</strong> The <a href="/mortgage-calculators/#payment">payment calculator</a> shows what a quarter point does to your payment.</li>
</ul>

<h2>After the announcement</h2>
<p>I post what the Bank decided on January 27, with its own wording, what prime did and what it means for each kind of mortgage. It will be on the <a href="/guides/">guides page</a> the same morning. The full 2027 calendar is on the <a href="/bank-of-canada-rate-announcement-dates/">rate announcement dates page</a>. The next decision after January is March 3, 2027.</p>

${callout("How this series works", "<p>Each Bank of Canada post covers one decision, before it happens or on the day. Figures are dated and sourced. The evergreen guides carry the rules, and these posts carry the event. Aftercare clients get the same note by email on decision day.</p>")}

${bocDates()}
${cta({ title: "Renewing or buying before spring?", text: "A 15-minute call is enough to check your mortgage type, your trigger rate or when your renewal rate hold can start. It's free, and there's no obligation." })}
`;

export default {
  slug: "/guides/bank-of-canada-january-2027-preview/",
  date: "2026-12-11",
  series: "boc",
  title: "Bank of Canada January 27, 2027 Decision | What to Watch",
  meta: "The Bank of Canada's next rate decision is January 27, 2027. Where the rate stands, the data dates that matter, what economists expect and how to prepare.",
  h1: "Bank of Canada January 27, 2027 rate decision: what to watch and how to prepare",
  crumb: "Bank of Canada, January 2027 preview",
  lede: "The first decision of 2027 is on Wednesday, January 27, with a new Monetary Policy Report. Where the rate stands after December's hike, the data that will decide it, what forecasters expect and what to do before then.",
  body,
  links: ["/guides/bank-of-canada-december-2026/", "/bank-of-canada-rate-announcement-dates/", "/early-mortgage-renewal/", "/mortgage-rate-hold/", "/fixed-vs-variable-mortgage/", "/interest-rate-differential/", "/mortgage-calculators/#payment", "/guides/"],
  faqs: [
    { q: "When is the next Bank of Canada rate decision?", a: "Wednesday, January 27, 2027, at 9:45 a.m. Eastern, which is 6:45 a.m. in BC. It's the first of eight decisions in 2027 and comes with a new Monetary Policy Report. The next one after that is Wednesday, March 3, 2027." },
    { q: "What is the Bank of Canada's rate right now?", a: "The policy rate is 2.75 percent. The Bank raised it by a quarter point on October 28 and again on December 9, 2026. The big banks set their prime rate at 4.95 percent from December 10, 2026. Variable mortgages and most lines of credit are priced from prime." },
    { q: "Will the Bank of Canada raise rates again in January 2027?", a: "No one knows yet. Right after the December decision, many economists expected a pause, while RBC expected more increases in the first half of 2027. Market pricing put the odds of a January hold at about 76 percent. The inflation and business survey data out on January 18 will matter most." },
    { q: "My mortgage renews in spring 2027. What should I do now?", a: "Find your maturity date. Most lenders will hold a renewal rate about 120 days before it, so a term ending by late May could be held before January 27. Get written offers from your lender and others. Many uninsured borrowers can switch lenders at renewal without a new stress test." },
    { q: "Should I lock my variable rate before January 27?", a: "It depends on how much a steady payment is worth to you, not on a forecast. Most lenders let you convert to a fixed term with no penalty, at their current fixed rate. Fixed rates follow bond yields, which often move before an announcement, so waiting for the day itself rarely helps." }
  ]
};
