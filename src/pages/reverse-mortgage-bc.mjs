import { short } from "../lib/short.mjs";
import { cta, callout } from "../lib/site.mjs";

const body = `
${short({ answer: "A reverse mortgage lets homeowners 55 and over borrow against their home with no regular payments. The interest is added to the balance, so the debt grows fast and the equity shrinks. It can suit someone staying for life. Compare a HELOC, downsizing and family options first.", who: "Owners 55 and over, and adult children helping a parent decide.", next: "See what your home could support in the <a href=\"/home-equity-estimator/\">home equity estimator</a>." })}

<h2>How a reverse mortgage works</h2>
<p>A reverse mortgage is a loan secured by your home. It's designed for owners aged 55 and over. Its defining feature is that no regular payments are required.</p>
<p>You borrow a lump sum, scheduled advances, or a mix of both. The interest isn't paid. It's added to the balance as it accrues (the example below compounds semi-annually). The loan is repaid when the home is sold, when the last borrower moves out for good or dies, or when you choose to repay it. Until then, you keep the title and you stay in the home. The lender's security is the house itself.</p>
<p>The amount available depends on your age, the home's value and location, and the lender's rules. Lenders in Canada typically allow up to about 55 percent of the appraised value. Some products go a little higher. The share rises with age, because a shorter expected term means less interest builds up. So a borrower at 55 is offered a smaller share than a borrower at 75.</p>
<p>The money isn't taxed as income. It doesn't affect Old Age Security or the Guaranteed Income Supplement, because it's a loan, not income. The interest rate is higher than on a regular mortgage. That's because the lender is lending with no payments for an uncertain period.</p>

<h2>The honest cost curve</h2>
<p>Before anything else, understand how the balance grows when nothing is paid. Interest compounds on interest. The example below is generic. It uses a round rate to keep the math simple, and it's not a quote or a prediction. It's here to show the shape of the curve, not a number you'll be offered.</p>
<p>Take a $300,000 reverse mortgage on a home worth $900,000. Use an illustrative 7 percent rate, compounded semi-annually.</p>
<ul>
<li>After five years, the balance is about $423,000.</li>
<li>After ten years, it's about $597,000.</li>
<li>After fifteen years, it's about $842,000.</li>
</ul>
<p>Say the home stayed at $900,000 the whole time. The owner's equity would fall from $600,000 to roughly $58,000 over fifteen years. If the home's value rose, the equity would hold up better. If it fell, it would be worse. Rates and values will both differ from the example, but the shape doesn't change. At a 7 percent rate, the balance doubles in roughly ten years, and the equity shrinks to match.</p>
<p>Canadian reverse mortgage lenders generally include a no-negative-equity guarantee. If the balance ever exceeds the home's value at repayment, the borrower or the estate doesn't owe the difference. That holds as long as the terms of the loan were kept. It protects the estate from a shortfall, but it doesn't protect the equity. By the time the guarantee matters, the equity is gone.</p>

<h2>Who it suits, and who it does not</h2>
<p>A reverse mortgage can be the right tool for a certain kind of owner. They plan to stay in the home for the rest of their life. Most of their wealth is in the house. They can't make payments, or don't want to. And they've thought about the effect on their estate and are at peace with it.</p>
<p>For that person, it turns a home they can't spend into income with no monthly bill. The no-negative-equity guarantee also removes the worst-case risk for their heirs.</p>
<p>It's a poor fit in other cases:</p>
<ul>
<li>You expect to move within a few years. The set-up costs are spread over a short time, and prepayment charges can apply.</li>
<li>You could make payments on a cheaper loan. The compounding cost of not paying is high.</li>
<li>You plan to leave the home to family. The balance eats into the inheritance.</li>
<li>Someone is talking you into it quickly. The decision has decades of consequences, and there's no reason it has to be made in a week.</li>
</ul>

<h2>The alternatives to compare</h2>
<p>Every reverse mortgage conversation should start with the alternatives. Each of them costs less in interest, if it's available to you.</p>
<ul>
<li><strong>A home equity line of credit.</strong> A <a href="/heloc-bc/">HELOC</a> charges a lower rate, and only on what you draw. But it needs interest payments each month, and you must qualify on income. That's the barrier for many retirees. If you have pension or investment income and need funds now and then, it's usually the better product.</li>
<li><strong>A regular refinance or second mortgage.</strong> These also cost less. They also need payments and income qualification. A <a href="/second-mortgage-bc/">second mortgage</a> may fit a short-term need. The <a href="/home-equity-estimator/">home equity estimator</a> shows the room under the standard limits.</li>
<li><strong>Downsizing.</strong> Selling and buying something smaller frees up equity in full, with no interest cost at all. The price is moving. For many people, it's the better money answer and the harder emotional one. The page on <a href="/downsizing-and-your-mortgage/">downsizing and your mortgage</a> walks through it.</li>
<li><strong>Family arrangements.</strong> Some families lend to a parent against the home, or buy a share of it. That keeps the equity in the family instead of paying it to a lender. These need a lawyer and a clear written agreement.</li>
<li><strong>Government and pension income.</strong> Before you borrow, make sure you're claiming every benefit you're entitled to. It costs nothing to check.</li>
</ul>
<div class="table-wrap"><table><caption>A reverse mortgage compared with the main alternatives</caption><thead><tr><th scope="col"></th><th scope="col">Reverse mortgage</th><th scope="col">HELOC</th><th scope="col">Downsizing</th></tr></thead><tbody><tr><th scope="row">Monthly payments</th><td>None required</td><td>Interest payments each month</td><td>None</td></tr><tr><th scope="row">Income qualifying</th><td>Not on income; age, home value and location</td><td>Yes, you must qualify on income</td><td>No</td></tr><tr><th scope="row">Interest cost</th><td>Higher rate, and interest compounds on itself</td><td>Lower rate, only on what you draw</td><td>None</td></tr><tr><th scope="row">How much you can access</th><td>Typically up to about 55 percent of value, rising with age</td><td>Up to 65 percent of value on its own, or 80 percent with your mortgage, at federally regulated lenders</td><td>All the equity you free up</td></tr><tr><th scope="row">What it means for the estate</th><td>Equity shrinks as the balance grows</td><td>The balance stays owing until it is repaid or the home is sold</td><td>Equity is kept, in cash or a smaller home</td></tr><tr><th scope="row">Best fit</th><td>Staying for life, little income, at peace with the estate effect</td><td>Pension or investment income, and money needed now and then</td><td>Ready to move</td></tr></tbody></table></div>

<p>Want to see the numbers? The <a href="/reverse-mortgage-calculator-bc/">reverse mortgage calculator</a> shows the most you could get and how the balance grows each year.</p>
${cta({ title: "Bring the family to the call", text: "A reverse mortgage is a family decision as much as a money one. Book a 15-minute call, and bring an adult child or anyone else it affects. I'll explain the cost curve, the alternatives and what the estate would look like. There's no pressure to go ahead." })}

<h2>The family conversation</h2>
<p>A reverse mortgage changes what the estate will be. Some adult children expect to inherit the home, or to help with its upkeep. They should know what's being considered before it's signed, not after.</p>
<p>The talks that go well are the ones where the whole family sees the numbers together. What will the balance be in ten and fifteen years? What might the home be worth? What would be left? Sometimes the family finds a cheaper setup among themselves. Sometimes they agree the reverse mortgage is the right call, and the parent goes ahead with everyone informed. Either outcome beats a surprise at the estate.</p>
<p>Reverse mortgage lenders in Canada require independent legal advice before the loan is signed. Take it seriously, not as a formality. The lawyer's job is to make sure you understand what you're signing and that nobody is pressuring you.</p>

<h2>Who offers them</h2>
<p>A small number of specialist lenders offer reverse mortgages in Canada. They include a federally regulated bank that has offered the product for decades, a second bank that joined the market more recently, and newer entrants. Each sets its own age rules, maximum share of value, rate, fees and prepayment terms. The terms differ enough that comparing them matters.</p>
<p>This page doesn't name products or quote rates. The terms change, and a rate on a page is out of date the day after it's written. I compare the current offers for each client and explain the differences in writing.</p>
<p>On a reverse mortgage arranged through a broker, the lender pays the broker and you pay nothing for the service. If a fee ever applied on a file, it would be disclosed to you in writing on a Form 1A before you commit. The lender's own fees for the appraisal, set-up and legal work are separate. The lender discloses those.</p>

<h2>After it is in place</h2>
<p>A reverse mortgage isn't something to set up and forget. Review the balance each year against the home's value. Your circumstances can also change in ways that make repaying or moving sensible. My <a href="/mortgage-aftercare-program/">aftercare program</a> includes that yearly review for my clients.</p>
<p>Are you or a parent thinking about a reverse mortgage? Or do you already have one and want a second opinion? <a href="/contact/">Contact me</a>. The conversation is confidential, and there's no obligation.</p>

${callout("Take the time", "<p>Nobody needs to decide on a reverse mortgage quickly. If someone is pressing you to sign, that's a reason to slow down. Get independent advice and involve your family. The loan will still be there next month.</p>")}
`;

export default {
  slug: "/reverse-mortgage-bc/",
  h1: "Reverse mortgages in BC: the honest pros, cons and costs",
  lede: "How a reverse mortgage works for homeowners 55 and over, what the balance does over five, ten and fifteen years when nothing is paid, who it suits, and the alternatives to compare first.",
  crumbs: [["Home", "/"], ["Refinancing", "/refinance-mortgage-bc/"], ["Reverse mortgages", "/reverse-mortgage-bc/"]],
  nav: "/refinance-mortgage-bc/", body,
  faqs: [
    { q: "Can I use a mortgage broker for a reverse mortgage?", a: "Yes. Reverse mortgages in Canada come from a small number of lenders, and a broker can compare them with other options like a HELOC or downsizing. I arrange reverse mortgages across BC, including Vancouver and the Fraser Valley, by phone and video from my Surrey office." },
    { q: "How does a reverse mortgage work in Canada?", a: "Homeowners aged 55 and over borrow against their home with no regular payments required. Interest is added to the balance monthly, and the loan is repaid when the home is sold, the last borrower moves out permanently or dies, or the borrower chooses to repay. Title stays with the owner." },
    { q: "How much can I get from a reverse mortgage?", a: "Typically up to about 55 percent of the appraised value, with some products slightly higher, and the share rises with age. The exact amount depends on your age, the home's value and location, and the lender's rules. The funds are not taxed as income." },
    { q: "What does a reverse mortgage cost over time?", a: "Because nothing is paid, interest compounds on interest and the balance roughly doubles in about ten years at a 7 percent rate, in a generic illustration. Equity shrinks accordingly unless the home's value rises enough to offset it. Rates are higher than on conventional mortgages." },
    { q: "Can I owe more than my home is worth?", a: "Canadian reverse mortgage lenders generally include a no-negative-equity guarantee: if the balance exceeds the home's value at repayment, the borrower or estate does not owe the difference, provided the loan terms were kept. The guarantee protects the estate from a shortfall, not the equity itself." },
    { q: "What are the alternatives to a reverse mortgage?", a: "A HELOC or conventional refinance if you can qualify on income and make payments, a second mortgage for a short-term need, downsizing to release equity without interest, family lending arrangements with a lawyer involved, and making sure all pension and government benefits are claimed." }
  ]
};
