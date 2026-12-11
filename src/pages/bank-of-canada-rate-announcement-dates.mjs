import { short } from "../lib/short.mjs";
import { cta, callout } from "../lib/site.mjs";
import { bocTable } from "../lib/boc-dates.mjs";

// Evergreen schedule page (Dec 8, 2026). Targets "bank of canada interest rate next date" and "rate announcement dates 2027".
// Dates live in src/lib/boc-dates.mjs. No rates or predictions in this copy: the benchmarks box carries the current numbers.
const body = `
${short({ answer: "The Bank of Canada announces its policy rate eight times a year, at 9:45 a.m. Eastern. That's 6:45 a.m. in BC. Four of those dates also come with a Monetary Policy Report. The full list is in the table below.", who: "Anyone with a variable-rate mortgage or a line of credit, anyone renewing in the next year, and buyers who want to know when payments could change.", next: "Save the dates, then check how a change would hit your payment with the <a href=\"/mortgage-calculators/#payment\">payment calculator</a>." })}

<h2>The next Bank of Canada rate announcements</h2>
<p>Here's the schedule. Each row disappears once the date has passed, so the top row is always the next announcement.</p>
${bocTable()}
<p>The Bank publishes the full year's schedule in advance, usually the summer before. It rarely moves a date. When it does, it says so on its website. If a date ever matters to a decision you're making, like when to lock a rate, check it there too.</p>
<p>Before each decision I post a preview, and on the day I post what the Bank decided. The next one is the <a href="/guides/bank-of-canada-january-2027-preview/">January 27, 2027 preview</a>.</p>

<h2>What happens on announcement day</h2>
<p>Here's how the morning usually goes, in BC time.</p>
<ul>
<li><strong>6:45 a.m.</strong> The Bank posts its decision and a short press release. It says whether its policy rate went up, went down or stayed the same, and why.</li>
<li><strong>Later that morning.</strong> On the four report dates, the Monetary Policy Report comes out with the decision. It's the Bank's full forecast for inflation and the economy. The Governor usually speaks to reporters later that morning.</li>
<li><strong>The same day.</strong> If the policy rate changed, the big banks usually announce a matching change to their prime rate. The new prime often takes effect the next day. Lenders vary, so check yours.</li>
<li><strong>About two weeks later.</strong> The Bank publishes a summary of the discussion behind the decision. It shows what the people who set the rate were weighing.</li>
</ul>
<p>I publish a plain-language note in my <a href="/guides/">guides</a> on each announcement day. It covers what changed and what it means for your mortgage.</p>

<h2>What a decision changes, and what it doesn't</h2>
<p>The Bank of Canada doesn't set mortgage rates. It sets one rate, the overnight rate, which is what banks charge each other for very short loans. That rate flows through to some mortgages right away and to others hardly at all.</p>
<div class="table-wrap"><table>
<caption>How a Bank of Canada change reaches you</caption>
<thead><tr><th scope="col">What you have</th><th scope="col">What happens after a change</th></tr></thead>
<tbody>
<tr><th scope="row">Variable-rate mortgage, adjustable payment</th><td>Your rate follows your lender's prime rate. Your payment usually changes within a cycle or two.</td></tr>
<tr><th scope="row">Variable-rate mortgage, fixed payment</th><td>Your payment stays the same, but more or less of it goes to interest. If rates rise far enough, your lender may ask you to pay more.</td></tr>
<tr><th scope="row">Home equity line of credit (HELOC)</th><td>Most are priced from prime, so your interest cost moves with it.</td></tr>
<tr><th scope="row">Fixed-rate mortgage</th><td>Nothing changes during your term. Fixed rates follow bond yields, which often move before the Bank does.</td></tr>
<tr><th scope="row">Renewing or buying soon</th><td>New fixed and variable offers can shift. A rate hold protects you while you shop.</td></tr>
</tbody></table></div>
<p>That last point surprises people. Fixed rates can rise or fall in the weeks before an announcement, because bond markets try to guess the decision. By the time the Bank speaks, fixed rates may have already moved. The page on <a href="/fixed-vs-variable-mortgage/">fixed versus variable</a> explains the difference in more detail.</p>

<h2>Report dates and the other four</h2>
<p>Four announcements a year come with a Monetary Policy Report. The other four don't. Both kinds can change the rate. The report dates just carry more detail about where the Bank thinks inflation and growth are heading.</p>
<p>That detail matters because markets react to the Bank's outlook, not only to the decision itself. A report that hints at future cuts or hikes can move bond yields, and fixed mortgage rates often follow. So report dates are worth a closer look if you're about to lock in a fixed rate.</p>

${callout("No one can tell you what the Bank will do", "<p>Economists publish forecasts before every announcement, and they're often split. I don't guess at decisions. What I can do is show you what your payment looks like if rates go up, down or stay put, so you're ready for any of the three.</p>")}

<h2>How to get ready for the next announcement</h2>
<p>You don't need to watch the news at 6:45 a.m. You just need to know where you stand. Here's what I'd check, depending on your situation.</p>
<h3>If you have a variable rate</h3>
<p>Know which kind of variable you have. With an adjustable payment, a quarter-point move changes what comes out of your account. With a fixed payment, it changes how fast you pay down the balance. Your mortgage documents show which one you have. The page on <a href="/variable-rate-mortgage/">variable-rate mortgages</a> walks through both.</p>
<h3>If you're renewing in the next six months</h3>
<p>Most lenders let you hold a renewal rate about 120 days before your maturity date. Holding a rate before an announcement takes the guesswork out of it. If rates fall, you can usually still take the better offer. The <a href="/mortgage-renewal-bc/">renewal guide</a> explains the timing, and the <a href="/mortgage-rate-hold/">rate hold</a> page covers what a hold does and doesn't protect.</p>
<h3>If you're buying</h3>
<p>A pre-approval with a rate hold protects you from a rise while you shop. It doesn't lock you into that lender. A change in rates also changes how much you qualify for, because the stress test is based on the rate you get. The <a href="/how-much-mortgage-can-i-afford/">affordability guide</a> shows how that works.</p>
<h3>If you have a line of credit</h3>
<p>Your HELOC interest moves with prime. If you carry a balance, a change shows up on your next statement. Some people move part of a large HELOC balance into a fixed-rate portion to make the cost predictable. Ask your lender whether yours allows that.</p>

<h2>Why these dates matter more in BC</h2>
<p>Homes in BC cost more than in most of Canada, so mortgages here are bigger. A quarter-point change on a large balance is a real number each month. Here's a simple example with round numbers. On a $700,000 variable-rate balance, a quarter point is about $1,750 a year in interest. That works out to roughly $146 a month before the balance shrinks.</p>
<p>That's not a reason to panic before every announcement. It's a reason to know your numbers. When you know what a change would cost, you can decide calmly whether to stay variable, lock in or simply carry on.</p>

<h2>How I keep clients posted</h2>
<p>Every client I work with gets a note from me after an announcement that affects them. If you're variable, I tell you what your new payment or amortization looks like. If you're coming up for renewal, I check whether it's a good moment to hold a rate. It's part of the <a href="/mortgage-aftercare-program/">aftercare</a> I do for every file, and it costs you nothing.</p>
<p>If you'd rather not track any of this yourself, sign up for a <a href="/mortgage-renewal-reminder/">renewal reminder</a>. I'll reach out well before your maturity date with options.</p>

${cta({ title: "Want to know what the next decision means for you?", text: "Send me your rate type and maturity date. I'll show you what your payment looks like if rates go up, down or stay the same.", href: "/contact/", label: "Contact me" })}
`;

export default {
  slug: "/bank-of-canada-rate-announcement-dates/",
  h1: "Bank of Canada rate announcement dates for 2027",
  lede: "When the Bank of Canada announces its policy rate, what time that is in BC, and what each decision changes for your mortgage.",
  crumbs: [["Home", "/"], ["Rates", "/mortgage-rates-bc/"], ["Bank of Canada dates", "/bank-of-canada-rate-announcement-dates/"]],
  nav: "/mortgage-rates-bc/", body,
  faqs: [
    { q: "When is the next Bank of Canada interest rate announcement?", a: "The table on this page always shows the next date at the top. In 2027 the Bank announces on January 27, March 3, April 28, June 2, July 21, September 8, October 27 and December 8. Confirm on the Bank of Canada's website, since a date can change." },
    { q: "What time is the Bank of Canada announcement in BC?", a: "The Bank announces at 9:45 a.m. Eastern time. That's 6:45 a.m. in British Columbia. On report dates, the Monetary Policy Report comes out at the same time." },
    { q: "How many times a year does the Bank of Canada announce its rate?", a: "Eight times a year, on fixed dates set out in advance. Four of those dates also include a Monetary Policy Report with the Bank's full economic forecast." },
    { q: "Does the Bank of Canada set mortgage rates?", a: "No. It sets the overnight rate. Variable-rate mortgages and lines of credit follow lender prime rates, which usually move with it. Fixed mortgage rates follow bond yields, which can move before or after a decision." },
    { q: "Should I lock in before a Bank of Canada announcement?", a: "It depends on your situation, not the date. If a rise would strain your budget, holding a rate early takes that risk off the table. Most holds don't oblige you to take the mortgage if a better offer comes along. I can run the numbers for your file." },
    { q: "Does my payment change right away?", a: "With an adjustable-payment variable mortgage, your payment usually changes within a payment cycle or two of a prime change. With a fixed-payment variable, the payment stays the same but the split between interest and principal shifts. Fixed-rate mortgages don't change until renewal." }
  ]
};
