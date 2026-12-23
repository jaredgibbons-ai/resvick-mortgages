import { cta, callout } from "../lib/site.mjs";
import { short } from "../lib/short.mjs";

const body = `
${short({
  answer: "On most BC mortgages, the lender pays the broker and you pay nothing. Fees to you only come up on some B-lender, private and commercial files, and you must see them in writing before you commit.",
  who: "You're wondering what a broker costs, or how to tell if a broker's fee is fair.",
  next: "Use the questions at the bottom of this page with any broker, or ask me on a 15-minute call."
})}
<h2>The short answer</h2>
<p>On most mortgages in BC, the lender pays the mortgage broker. You pay nothing.</p>
<p>That's how it works with mainstream lenders, usually called A lenders. These are the banks, credit unions and monoline lenders that lend on standard guidelines. Ask me to arrange a mortgage with an A lender, and you won't get a bill for my work. Not a small one, not a hidden one, none.</p>
<p>Fees to you only show up in a narrower set of cases: some B-lender and private files, and commercial mortgages. When they do, you see them in writing before you commit, on forms the BC Financial Services Authority (BCFSA) requires. This page walks through both cases, so you can spot them with any broker.</p>

<h2>How lender compensation works</h2>
<p>Lenders need borrowers, and finding them is expensive. Branches, advertising and sales teams all cost money.</p>
<p>A lender that takes applications through brokers pays the brokerage a fee when a mortgage funds. That fee comes out of the lender's own revenue. It isn't tacked onto your rate or your balance as a separate charge. If the mortgage doesn't fund, there's no payment at all.</p>
<p>Two parts of the arrangement are worth knowing.</p>
<ul>
<li><strong>The payment goes to the brokerage.</strong> Under BCFSA's rules, the brokerage gets paid, not the individual broker. I work under Xeva Mortgage LLP, brokerage licence #X300203. The brokerage is the licensed party that receives the payment.</li>
<li><strong>It's disclosed.</strong> A BC mortgage broker must tell you in writing how the brokerage is paid. BCFSA's Form 1A lists the possible sources. Form 4 shows the expected pay on your deal, as an amount or an estimate of how it's worked out.</li>
</ul>

<h2>When borrowers do pay</h2>
<p>Some borrowers don't fit an A lender's guidelines, and that's where fees can come in. Think of a self-employed borrower whose income is hard to prove. Or someone rebuilding after credit trouble. Or a property mainstream lenders won't touch.</p>
<p>These files may go to a B lender or a private lender, where the money works differently. The broker's work on a complex file is heavier. The lender may pay less, or pay in a different way. A fee to the borrower may be part of the deal.</p>
<p>You can read about these lenders on the pages about <a href="/b-lender-mortgage-bc/">B-lender mortgages</a> and <a href="/private-mortgage-lending-bc/">private mortgage lending</a>.</p>
<h3>Commercial mortgages</h3>
<p>Commercial files work differently. On a commercial mortgage, you pay the broker's fee. That's normal on commercial deals, and it's the one case where a fee is part of the plan from the start.</p>
<p>The fee depends on the deal, so I don't quote one here. You'll see it in writing before you sign anything. The page on <a href="/commercial-mortgages-bc/">commercial mortgages</a> explains how those files work.</p>
<p>BCFSA's Form 1A, the Disclosure of Representation to Borrower, says a brokerage may be paid in three ways:</p>
<ol>
<li>Fees charged to the borrower.</li>
<li>Remuneration from the lender.</li>
<li>Remuneration from third parties, such as referral arrangements.</li>
</ol>
<p>Two more rules protect you. On a consumer mortgage, a brokerage can only take its fees from the mortgage amount when the mortgage funds. So there are no upfront fees for arranging a consumer mortgage. That includes application and cancellation fees.</p>
<p>The exception is costs someone else charges, like an appraisal or legal fees. If you ever see an upfront fee the broker keeps whether or not your mortgage funds, start asking questions.</p>
<p>The rule is easy to remember. Whenever a fee to you is part of the plan, you should see it in writing before you commit. It should show an amount, or how the amount is worked out. I tell you plainly on the first call if a file looks like it's heading that way.</p>

<p>More questions about working with a broker? The <a href="/mortgage-faq/">mortgage FAQ</a> has straight answers.</p>
${cta({ title: "Ask the question on a call", text: "Want to know exactly what a mortgage would cost you, in every sense? Ask me on a 15-minute call. I'll tell you plainly." })}

<h2>Why free does not mean biased</h2>
<p>Here's a fair worry that people are often too polite to say out loud. If the lender pays the broker, won't the broker steer you to whoever pays the most? Good question. The answer has three parts.</p>
<ul>
<li><strong>The comparison is written down.</strong> Every client gets a written side-by-side of real lender options. It's described on the page about the <a href="/lender-comparison-report/">Lender Comparison Report</a>. If one lender looks better on rate but worse on penalties, you can see it and decide.</li>
<li><strong>Disclosure is required.</strong> The rules above mean the arrangement isn't hidden from you.</li>
<li><strong>The relationship continues after funding.</strong> My aftercare program keeps me involved for the life of the mortgage. That's a strong reason to recommend the right mortgage, not just the quickest one to fund.</li>
</ul>
<p>It also helps to look at the alternative. A bank loan officer is paid by the bank, and can only offer the bank's products. A broker is paid by whichever lender you end up with, and can offer several.</p>
<p>Neither setup is free of incentives. What matters is that the incentives are disclosed and the comparison is visible. There's more on this on the <a href="/mortgage-broker-vs-bank/">broker versus bank</a> page.</p>

<h2>Common myths about broker cost</h2>
<ul>
<li><strong>"Brokers raise the rate to cover their fee."</strong> On an A-lender mortgage, the lender pays the fee, and it isn't added to your rate. The written comparison lets you see the rates and terms on offer side by side.</li>
<li><strong>"If it's free, the service must be thin."</strong> The work is real. It covers the application, lender selection, paperwork, negotiation and managing the file to funding. Who pays says nothing about how much work gets done.</li>
<li><strong>"Banks never charge fees and brokers always do."</strong> Neither is true. Banks can charge fees for some products or services. Brokers on A-lender files don't charge the borrower.</li>
<li><strong>"The cheapest rate is the cheapest mortgage."</strong> Penalties, prepayment limits and flexibility change what a mortgage costs. The <a href="/mortgage-rates-bc/">guide to mortgage rates</a> shows how to think about it.</li>
</ul>

<h2>What to ask any broker</h2>
<p>Whether or not you work with me, these questions give you a clear picture before you start. Don't be shy about asking.</p>
<ol>
<li>Will I pay you anything directly on this mortgage? If so, how much, and when?</li>
<li>Can I see the BCFSA disclosure forms before I commit?</li>
<li>Are you recommending an A lender or a B or private lender, and why?</li>
<li>Which lenders did you compare, and can I see the comparison in writing?</li>
<li>What happens if the mortgage doesn't fund?</li>
<li>Who will I talk to during the process, and after funding?</li>
</ol>
<p>You can also check any BC mortgage broker's licence in BCFSA's public Find a Mortgage Broker lookup. My own licence number is MB503619. There's more about my background and how I work on the <a href="/about-joshua-resvick/">About page</a>.</p>

${callout("The short version", "<p>On A-lender mortgages, the lender pays and you don't. Fees to you come up on some B-lender and private files, and on commercial mortgages. They're disclosed in writing before you commit. They're never collected upfront for arranging a consumer mortgage, apart from outside costs like an appraisal or legal work.</p>")}

<p>Got a question about the cost of working with a broker, or about a mortgage you're weighing up? <a href="/contact/">Contact me</a>.</p>
`;

export default {
  slug: "/how-mortgage-brokers-get-paid/",
  crumbs: [["Home", "/"], ["About Joshua Resvick", "/about-joshua-resvick/"], ["How brokers get paid", "/how-mortgage-brokers-get-paid/"]],
  h1: "How mortgage brokers get paid in BC",
  lede: "On most mortgages the lender pays the broker, and you pay nothing. Fees arise only on B-lender, private and commercial files, and are disclosed in writing first.",
  crumb: "How brokers get paid", nav: "/about-joshua-resvick/", body,
  faqs: [
    { q: "How much does a mortgage broker cost?", a: "On an A-lender mortgage, nothing: the lender pays the broker. Fees to the borrower can arise on B-lender, private and commercial files, and they must be disclosed in writing before you commit. BC rules also prevent upfront fees for arranging a consumer mortgage, apart from third-party costs like an appraisal." },
    { q: "Do I pay a mortgage broker?", a: "Not on a mortgage placed with an A lender. You may pay a fee on some B-lender or private-lender mortgages, and you pay the broker's fee on a commercial mortgage. The disclosure forms will show you the amount or how it's calculated. Ask any broker to explain in writing before you proceed." },
    { q: "Are there mortgage broker fees in BC?", a: "There can be, but mostly on non-standard files. BCFSA's Form 1A lists three ways a brokerage can be paid: fees from the borrower, payment from the lender, and payment from third parties such as referral sources. Each must be disclosed to you." },
    { q: "Does the lender's payment affect which lender I am offered?", a: "It can create an incentive, which is exactly why disclosure and comparison matter. I give every client a written Lender Comparison Report, so rate, penalties and flexibility sit side by side, and you can judge the recommendation for yourself before you commit to anything." },
    { q: "Where can I verify a broker's licence?", a: "BCFSA keeps a public Find a Mortgage Broker lookup on its website. I work under Xeva Mortgage LLP, brokerage licence #X300203, and I encourage you to check the licence of any professional you're considering, so you know who regulates them and how to raise a concern if you ever need to." }
  ]
};
