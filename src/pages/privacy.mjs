import { SITE } from "../lib/site.mjs";
// Plain-language policy. Still needs legal review by Josh/Xeva before launch (docs/LAUNCH-CHECKLIST.md). Page stays noindex until then. Update when forms, vendors or analytics change.
export default {
  slug: "/privacy/",
  h1: "Privacy policy",
  lede: "What this website collects, what it does with it, and the choices you have. Written in plain language.",
  crumb: "Privacy policy", nav: "",
  body: `
<p class="small"><strong>Last updated December 8, 2026.</strong></p>
<h2>Who is responsible</h2>
<p>This website is operated by Resvick Mortgages, the working name of Joshua Resvick, Mortgage Broker, Xeva Mortgage LLP, #106, 2626 Croydon Drive, Surrey, BC V3Z 0S8. Joshua is the person responsible for privacy. Questions or requests about your information can go to <a href="mailto:${SITE.email}">${SITE.email}</a> or ${SITE.phone}.</p>
<h2>What Joshua collects</h2>
<p>Joshua collects what you type into a form on this site. Which details he asks for depends on the form.</p>
<ul>
<li><strong>Contact, call-back, checklist and quiz forms.</strong> Your name, email address, phone number if you give one, what you are looking for, an optional timeline, your message and your answers.</li>
<li><strong>Renewal reminder and check-up.</strong> Your name, email, mortgage maturity month and year, and your current lender if you choose to share it.</li>
<li><strong>Application and accepted-offer forms.</strong> These ask for more, because they start a mortgage file. Expect questions about your income and employer, monthly debts, down payment, the property and price, an existing balance and your maturity date.</li>
<li><strong>Referral form.</strong> The name and contact details of a person you would like Joshua to help. Please send these only if that person has agreed to be contacted.</li>
<li><strong>Booking.</strong> If you book a call, Cal.com collects your name, email and chosen time.</li>
</ul>
<p>He also records which page a form was sent from, any campaign tags in the link you followed, and the consent choices you made. The site's hosting service sees standard technical details when you visit, such as your IP address and browser type.</p>
<h2>What Joshua does not ask for</h2>
<p>These forms do not ask for your Social Insurance Number, date of birth, or bank or card numbers, and they do not accept attachments. Please do not type them into a message box. No credit check is run from a website form. If a lender needs one later, it asks for your separate permission first.</p>
<h2>Calculators and saved progress</h2>
<p>The calculators run in your browser, and the figures you enter are not sent to Joshua unless you choose to send them. There are two ways to do that. Under a calculator result, the "Email me my results" form sends Joshua your name, your email, the figures you entered and the result you saw, so he can reply. On the home equity estimator and the check-up, a box that is not ticked until you tick it adds your figures to the message you send Joshua. If you don't use either, your figures stay in your browser.</p>
<h2>Free printables</h2>
<p>The printable PDFs download without a form. If you ask for one by email, your name and email go to Joshua, and an email with the download link is sent to you. That email is only the link you asked for. You get tips or rate updates only if you tick that box.</p>
<p>The application form can save your progress on your own device, so you can stop and come back. That copy stays in your browser, and it is cleared when you send the form. You can also clear it yourself through your browser settings.</p>
<h2>Analytics and cookies</h2>
<p>The site asks before it uses Google Analytics. A notice at the bottom of the page offers Accept and Decline. If you decline, or you do not answer, Google Analytics does not load. If you accept, it counts visits and clicks, such as clicks on the booking button or phone number, and it may set cookies in your browser. Joshua set it up to receive the page and the tool or reason involved. He does not send it your name, email, income, balances or property values.</p>
<p>The site keeps your choice in your browser. You can change it any time with Cookie settings at the bottom of any page. The site works the same either way.</p>
<h2>Why Joshua uses your information</h2>
<p>Joshua uses it to reply to you, to help with your mortgage question, and to carry out a mortgage application you ask for. Your agreement to be contacted about your enquiry is part of sending the form.</p>
<p>Joshua sends marketing email, such as rate updates and mortgage tips, only if you tick the separate, optional box. Renewal reminders are sent only if you tick the reminder box. Each marketing email shows who sent it and has an unsubscribe link. One unsubscribe stops all marketing messages. Messages about a file you already have with Joshua are separate.</p>
<h2>Who sees it</h2>
${SITE.turnstileKey ? `<p>The forms use Cloudflare Turnstile, a spam check. It looks at basic details from your browser to tell a person from a bot. It loads only when you start to fill in a form.</p>
` : ""}${SITE.mapsKey ? `<p>On the application, the property address box suggests addresses as you type. What you type in that box is sent to Google to find matching addresses. Nothing else on the form is sent to Google.</p>
` : ""}<p>Enquiries go to the brokerage's customer records system, so each person has one record instead of scattered emails. Other service providers help run the site: the hosting and form-handling service, Cal.com for booking, and Google for analytics. If you apply, your file goes to the lenders, insurers and lawyers or notaries involved in your application, and only for that purpose. He may also have to share records with a regulator, such as BCFSA, if the law requires it. Joshua does not sell your information.</p>
<p>Some of these providers are based outside Canada, including in the United States. Your information may be stored or handled there, and the laws of that place may apply to it.</p>
<h2>How long Joshua keeps it</h2>
<p>Joshua keeps your information as long as he needs it for the reasons above, and as long as the law requires mortgage brokerages to keep records. When it is no longer needed, he deletes it or removes what identifies you.</p>
<h2>How Joshua protects it</h2>
<p>The site uses an encrypted connection (HTTPS). Access to enquiry records is limited to the people who need it. No system is perfectly secure, so please keep financial documents off email. When Joshua needs documents, he sends a secure upload link.</p>
<h2>Your choices</h2>
<p>You may ask to see the personal information Joshua holds about you, ask for corrections, withdraw your consent, or ask him to delete it. Some records must be kept under the rules that apply to mortgage brokerages, and he will tell you if that applies. BC's Personal Information Protection Act and Canada's anti-spam legislation govern these practices. Write to <a href="mailto:${SITE.email}">${SITE.email}</a> and Joshua will respond.</p>
<p>If you are not satisfied with his answer, you can contact the Office of the Information and Privacy Commissioner for British Columbia.</p>
<h2>Children</h2>
<p>This site is for adults arranging a mortgage. It is not aimed at children, and Joshua does not knowingly collect information from them.</p>
<h2>Changes to this policy</h2>
<p>Joshua may update this policy as the site changes. The current version is always at this address, with the date it was last updated at the top.</p>`
};
