import { short } from "../lib/short.mjs";
import { TOOLS } from "../lib/tools.mjs";
import { cta, callout } from "../lib/site.mjs";

const body = `
${short({ answer: "Put in your balance, your lender's renewal offer and one other rate. You'll see the monthly payment, the interest over the term and the balance you carry out of it, for staying, switching and refinancing, side by side.", who: "BC homeowners with a renewal letter in hand, or a maturity date in the next six months.", next: "Fill in the calculator below. It takes about two minutes, and you don't need an email address." })}
<h2>Compare your renewal options</h2>
<p>Your renewal letter gives you one offer. This calculator lets you test it against the others you could take. Put in the rate your lender offered, a rate from another lender and, if you're thinking about it, a refinance rate. Then read the three results side by side.</p>
<div class="tools">${TOOLS.renewal()}</div>
<p>Everything runs in your browser. Nothing you enter is sent anywhere unless you choose to email yourself the results. The sections below explain each box and each number, so you can check the math and know what to ask your lender.</p>

<h2>What to enter, and where to find it</h2>
<p>Most of what you need is on your renewal letter or your latest mortgage statement.</p>
<ul>
<li><strong>Balance at renewal.</strong> The amount you'll owe on your maturity date. Your renewal letter usually shows it. If it doesn't, use the balance on your latest statement. The result will be close enough to compare.</li>
<li><strong>Years left on amortization.</strong> How long until the mortgage is fully paid off at your current payment. Your statement lists it as the remaining amortization.</li>
<li><strong>Your current rate.</strong> Optional. Put it in to see how much your payment changes from today.</li>
<li><strong>Term to compare.</strong> Most people compare five years. Use three if that's what you're weighing.</li>
<li><strong>A. Stay.</strong> The rate on your renewal letter. If you've asked your lender for a better rate and got one, use that.</li>
<li><strong>B. Switch.</strong> A rate quoted by another lender for the same balance and amortization. On a straight switch, the new lender often covers the legal and appraisal costs, so the cost box can stay at zero.</li>
<li><strong>C. Refinance.</strong> Optional. Use it if you want to change the amortization or borrow more. Put the legal, appraisal and any lender fees in the cost box.</li>
</ul>
<p>No outside quote yet? The <a href="/mortgage-renewal-rates-bc/">renewal rates page</a> explains what sets the rate you'll be offered. Or <a href="/contact/">get in touch</a> and I'll get you real numbers.</p>

<h2>How to read the result</h2>
<p>The table shows each option over the same term. Four rows do most of the work.</p>
<h3>Monthly payment</h3>
<p>This is the payment at each rate, over the amortization you have left. If you entered your current rate, the next row shows how much more or less you'd pay each month. Many people renewing now see their payment rise, because they signed when rates were much lower.</p>
<h3>Interest over the term</h3>
<p>This is the number to compare. It's the interest you'd pay during the term, before you renew again. A small gap in rate becomes a real gap in dollars over five years.</p>
<h3>Costs you pay</h3>
<p>These are the costs you typed in for each option. Interest plus costs is the fair way to compare a switch or a refinance against staying put.</p>
<h3>Balance at end of term</h3>
<p>This is what you'd still owe when the term ends. A lower rate means more of each payment goes to the balance, so you also leave the term owing less.</p>

<h2>A worked example you can reproduce</h2>
<p>These rates are made up for the example, not quotes. Type them in and you'll see the same results. Say you owe $450,000 at renewal, with 20 years left on the amortization. You signed at 1.89 percent five years ago, so today's payment at that rate would be $2,251.54 a month. Your lender offers 4.79 percent for five years. Another lender quotes 4.29 percent.</p>
<div class="table-wrap"><table><thead><tr><th></th><th class="num">A. Stay at 4.79%</th><th class="num">B. Switch at 4.29%</th></tr></thead><tbody>
<tr><th scope="row">Monthly payment</th><td class="num">$2,906.26</td><td class="num">$2,787.07</td></tr>
<tr><th scope="row">Change from today's payment</th><td class="num">+$654.72</td><td class="num">+$535.53</td></tr>
<tr><th scope="row">Interest over five years</th><td class="num">$98,188</td><td class="num">$87,655</td></tr>
<tr><th scope="row">Balance at end of term</th><td class="num">$373,812</td><td class="num">$370,431</td></tr>
</tbody></table></div>
<p>The switch saves about $119 a month. Over five years it saves $10,533 in interest, and you finish the term owing $3,381 less. That's the case for comparing before you sign, even when your lender's offer looks reasonable.</p>

${callout("Why a switch at maturity is usually cheap", "<p>Your term has ended, so there's nothing to break and no prepayment penalty. Your old lender may charge a small discharge fee. On a straight switch, the new lender often pays the legal and appraisal costs. A switch at the same balance can also skip the stress test. My page on <a href=\"/stress-test-exemption-switching-lenders/\">the stress-test exemption for switching lenders</a> explains the conditions.</p>")}

<h2>Renewing early? Add the penalty</h2>
<p>This calculator assumes you're comparing at maturity. If you want to leave before your term ends, your lender will usually charge a prepayment penalty. That can wipe out the savings from a lower rate.</p>
<p>Run the <a href="/mortgage-penalty-calculator/">mortgage penalty calculator</a> first. Then put the penalty in the cost box for the switch or the refinance. If the option still wins, leaving early may make sense. My guide to <a href="/early-mortgage-renewal/">renewing early</a> covers the 120-day window and the blend-and-extend offers lenders make.</p>
<p>Not sure when your term ends, or what's left on it? The <a href="/mortgage-check-up/">mortgage check-up</a> reads your statement figures and tells you where you stand.</p>

<h2>What the calculator can't know</h2>
<p>It compares rates, payments and costs. That's most of the decision, but not all of it.</p>
<ul>
<li><strong>The fine print.</strong> Two mortgages at the same rate can have very different penalties, prepayment limits and portability. Those matter if you might sell or refinance during the term.</li>
<li><strong>Whether you qualify.</strong> A switch needs a new approval. The new lender checks your credit, income and property. If any of those have changed, tell me early.</li>
<li><strong>A changing balance.</strong> The calculator keeps the balance the same for every option. Borrowing more turns a switch into a refinance, with different rules and costs. The <a href="/refinance-mortgage-bc/">refinancing guide</a> explains them.</li>
<li><strong>Collateral charges.</strong> Some mortgages, often from credit unions and some banks, are registered in a way that makes switching cost more. Your renewal letter or your lawyer can tell you which kind you have.</li>
</ul>
<p>The full picture is on the <a href="/mortgage-renewal-bc/">mortgage renewal guide</a> and the page on <a href="/switch-mortgage-lenders-at-renewal/">switching lenders at renewal</a>. If your letter has arrived and you're not sure what it says, read my <a href="/mortgage-renewal-letter-explained/">renewal letter explainer</a>.</p>
<p>What does my help cost? On a renewal or switch with a mainstream lender, the lender pays me and you pay nothing. If your file needs a B lender or a private lender, any fee is shown to you in writing first, on BCFSA's Form 1A, before you sign anything.</p>

${cta({ title: "Want real rates in the calculator?", text: "Book a 15-minute call. Send me your renewal letter, and I'll come back with written offers from other lenders you can put straight into the boxes above." })}

<p>The full set of tools, including payment, affordability and penalty calculators, is on the <a href="/mortgage-calculators/">mortgage calculators</a> page.</p>
`;

export default {
  slug: "/mortgage-renewal-calculator/",
  h1: "Mortgage renewal calculator: stay, switch or refinance",
  lede: "Test your lender's renewal offer against a switch and a refinance. See the payment, the interest over the term and the balance you'd leave with, side by side.",
  crumbs: [["Home", "/"], ["Calculators and tools", "/mortgage-calculators/"], ["Mortgage renewal calculator", "/mortgage-renewal-calculator/"]],
  nav: "/mortgage-calculators/", calc: true, body,
  faqs: [
    { q: "How do I calculate my new mortgage payment at renewal?", a: "You need three numbers: your balance at renewal, the years left on your amortization and the new rate. The calculator on this page does the math with Canadian semi-annual compounding. Your renewal letter shows the lender's figure, which should be close to the result here." },
    { q: "Why is my payment going up at renewal?", a: "Usually because rates are higher than when you signed. Your balance is lower, but the higher rate means more of each payment goes to interest. Some lenders also reset the payment to keep you on your original amortization schedule." },
    { q: "Is it worth switching lenders at renewal for a small rate difference?", a: "Often yes. On a $450,000 balance, half a point can be worth around $10,000 in interest over five years. At maturity there's no penalty, and the new lender often covers the legal and appraisal costs, so even a modest gap can pay." },
    { q: "Can I use this calculator to renew early?", a: "Yes, with one extra step. Leaving before maturity usually means a prepayment penalty. Estimate it with the penalty calculator, then enter it as a cost for the switch or refinance option to see whether it still comes out ahead." },
    { q: "Does the calculator include the stress test?", a: "No. It compares costs, not approval. A straight switch at the same balance can skip the stress test, but the new lender still checks your credit, income and property. Borrowing more is a refinance, which does need it." }
  ]
};
