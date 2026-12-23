import { cta, callout } from "../lib/site.mjs";
import { bocDates } from "../lib/boc-dates.mjs";
import { short } from "../lib/short.mjs";

const body = `
${short({
  answer: "On October 28, 2026, the Bank of Canada lifted its policy rate a quarter point, to 2.50 percent. It was its first increase since 2023. The big banks took prime to 4.70 percent the next day, so adjustable payments rose and static-payment variables started paying down more slowly.",
  who: "You want the record of the October decision. For where rates stand now, read the <a href=\"/guides/bank-of-canada-december-2026/\">December decision post</a>.",
  next: "Check which kind of variable you have, then run the <a href=\"/mortgage-calculators/#payment\">payment calculator</a> with your balance."
})}
<h2>What the Bank decided</h2>
<p>On Wednesday, October 28, 2026, the Bank of Canada raised its target for the overnight rate. It went up by 25 basis points, from 2.25 percent to 2.50 percent. That put the Bank Rate at 2.75 percent and the deposit rate at 2.45 percent (Bank of Canada, October 28, 2026).</p>
<p>It was the first increase since July 2023. It ended a run of decisions that held the rate at 2.25 percent.</p>
<p>The Bank said inflation had been higher and more stubborn than it expected in July. Energy prices were still high. The Bank raised the rate to lower the risk that those costs spread into the prices of other goods and services.</p>
<p>At the time, headline inflation had been around 3 percent since April. The Bank expected it to reach about 3.5 percent by year-end. Leaving out gasoline, inflation was 2.2 percent in September. The Bank's core measures were close to 2 percent. It projected inflation to average 3 percent in 2027 and to return to 2 percent by the middle of 2028.</p>
<p>On growth, the Bank said the economy grew 3.3 percent in the second quarter. Indicators pointed to about 2 percent growth in the third. It expected growth to slow in the fourth quarter because of new U.S. tariffs, then pick up in 2027. The unemployment rate had been around 6.5 percent for several months. Housing, the statement said, was expected to stay fairly weak.</p>
<p>The sentence that matters most for borrowers is the guidance at the end. Governing Council said the policy rate may need to rise further. It also said it would proceed carefully, given the uncertainty. That was neither a promise of more increases nor a promise of a pause.</p>
<p>The next announcement came on December 9, 2026. The <a href="/guides/bank-of-canada-december-2026/">December decision post</a> covers what happened. The next Monetary Policy Report is due January 27, 2027.</p>

<h2>What happened to prime</h2>
<p>Your mortgage isn't priced off the policy rate itself. A variable rate is set against your lender's prime rate, and each lender decides when to move prime. In practice the big banks follow the Bank of Canada within a day, by the same amount.</p>
<p>October followed the pattern. National Bank set prime at 4.70 percent effective October 29, 2026, up from 4.45 percent, and the other large banks matched it (National Bank of Canada, October 28, 2026). So a mortgage priced at prime minus 0.90 went from 3.55 to 3.80 percent that day.</p>

<h2>What it meant for variable-rate holders</h2>
<p>The October increase hit the two kinds of variable mortgage differently. If your payment moves with prime, it rose on the next payment date after your lender repriced. On a $500,000 balance with 22 years left, a 0.25-point rise added roughly $65 to $70 a month. That figure is an example, worked out with my payment calculator. Your lender's statement is what counts.</p>
<p>If your payment stays the same, it didn't change. Less of each payment went to the balance instead, so the amortization got a little longer. The thing to watch on that kind of mortgage is the trigger rate. That's the point where the payment no longer covers the interest. One quarter point was unlikely to push a recent mortgage there. Static-payment mortgages taken in 2021 or 2022 were the ones to check.</p>
<p>The <a href="/variable-rate-mortgage/">variable rate mortgage guide</a> explains both kinds. The <a href="/fixed-vs-variable-mortgage/">fixed vs variable guide</a> covers converting to a fixed term, which most variable mortgages allow with no penalty.</p>

<h2>What it meant for renewals and fixed rates</h2>
<p>For anyone renewing, October didn't change the plan. People coming off terms set in 2021 or early 2022 were always going to see a higher rate. The answer was the same as ever. Start about 120 days out, get the offer in writing and compare it with other lenders.</p>
<p>Since late 2024, many uninsured borrowers can switch lenders at renewal without a new stress test, as long as the balance and amortization don't go up. The <a href="/stress-test-exemption-switching-lenders/">stress-test exemption guide</a> covers who qualifies. The <a href="/mortgage-renewal-bc/">renewal guide</a> and the <a href="/early-mortgage-renewal/">early renewal guide</a> cover the timing.</p>
<p>Fixed rates follow bond yields, not the policy rate. The Bank noted that yields had already risen since July, so part of the October move was priced in before the announcement. For buyers, the practical step was a rate hold. The <a href="/mortgage-rate-hold/">rate hold guide</a> explains how long they last. The <a href="/5-year-fixed-mortgage-rate/">5-year fixed</a> and <a href="/3-year-fixed-mortgage-rate/">3-year fixed</a> pages set out who each term suits.</p>

<h2>What happened next</h2>
<p>The Bank's October guidance said the rate might need to rise further, and that it would move carefully. On December 9, 2026, it raised the rate again, by another 0.25 points to 2.75 percent. The <a href="/guides/bank-of-canada-december-2026/">December decision post</a> has the current figures and what to do now.</p>
<p>Two rules from October still hold. Don't break a fixed mortgage to react to one announcement, because the penalty can be large. The <a href="/interest-rate-differential/">IRD guide</a> explains why. And run your own numbers rather than going by a headline. The <a href="/mortgage-calculators/#payment">payment calculator</a> shows what a quarter point does to your payment, and the <a href="/mortgage-renewal-calculator/">mortgage renewal calculator</a> compares staying, switching and refinancing.</p>

${callout("How this series works", "<p>Each post covers one decision, on or near the day it happens. It quotes the Bank's own statement rather than a headline. Figures are dated. The evergreen guides linked above carry the rules, and this post carries the event. Clients in the aftercare program get the same note by email on decision day.</p>")}

${bocDates()}
${cta({ title: "Want this applied to your own mortgage?", text: "A 15-minute call is enough to work out what October's decision means for your payment, your trigger rate or your renewal. It's free, and there's no obligation." })}
`;

export default {
  slug: "/guides/bank-of-canada-october-2026/",
  date: "2026-10-30",
  updated: "2026-12-20",
  series: "boc",
  title: "Bank of Canada October 2026 Rate Decision | What It Means",
  meta: "The Bank of Canada raised its policy rate to 2.50% on October 28, 2026. What it means for variable-rate holders, renewals in the next year and fixed rates.",
  h1: "Bank of Canada raises its rate to 2.50 percent: what it means for your mortgage",
  crumb: "Bank of Canada, October 2026",
  lede: "The first increase since 2023. What the Bank said, why, what prime did the next day, and what it changes for variable-rate holders, upcoming renewals and anyone shopping for a fixed rate.",
  body,
  links: ["/variable-rate-mortgage/", "/fixed-vs-variable-mortgage/", "/stress-test-exemption-switching-lenders/", "/mortgage-renewal-bc/", "/early-mortgage-renewal/", "/mortgage-rate-hold/", "/5-year-fixed-mortgage-rate/", "/3-year-fixed-mortgage-rate/", "/mortgage-calculators/#payment", "/mortgage-renewal-calculator/", "/interest-rate-differential/", "/guides/bank-of-canada-december-2026/"],
  faqs: [
    { q: "How much did the October 2026 increase add to a variable payment?", a: "On an adjustable-rate mortgage, about $65 to $70 a month on a $500,000 balance with 22 years left, worked out with my payment calculator. Static-payment variables kept the same payment, but less of it went to the balance. Your lender's notice shows your exact figure." },
    { q: "Why did prime go to 4.70 percent in October 2026?", a: "The large banks raised their prime rates by the same 0.25 points as the Bank of Canada, effective October 29, 2026. Prime had been 4.45 percent. A variable rate priced as prime minus a discount rose by the same amount on the day the lender repriced." },
    { q: "Did fixed rates go up after the October decision?", a: "Fixed rates track bond yields, and yields had already climbed since July, so part of the increase was in fixed pricing before October 28. Each lender moves its fixed rates on its own schedule, so a current written quote tells you more than the headline." },
    { q: "Did the Bank of Canada raise rates again after October?", a: "Yes. On December 9, 2026, it raised the policy rate another 0.25 points, to 2.75 percent. The December decision post covers what that changed for variable-rate holders, renewals and fixed rates, and what to do now." }
  ]
};
