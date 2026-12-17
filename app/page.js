"use client";

import { useMemo, useState } from "react";

const EMAIL = "dabshid617@gmail.com";
const UPWORK = "https://www.upwork.com/freelancers/~01f066365a3794b07e";

const services = [
  {
    icon: "◎",
    title: "Campaign Strategy",
    text: "The right objective, audience and offer before a dollar is spent — sales, leads, messages or traffic.",
    tags: ["Audience research", "Offer", "Budget plan"],
  },
  {
    icon: "✦",
    title: "Ad Creative & Copy",
    text: "Hooks, primary text, headlines and visuals built to stop the scroll and make the next step obvious.",
    tags: ["Hooks", "UGC scripts", "Image & video ads"],
  },
  {
    icon: "↗",
    title: "Lead Generation",
    text: "Facebook lead forms and WhatsApp / Messenger funnels that make it easy for customers to enquire.",
    tags: ["Lead forms", "WhatsApp funnel", "Follow-up"],
  },
  {
    icon: "◐",
    title: "Testing That Learns Fast",
    text: "Structured creative and audience tests, so winners get more budget and losers get cut early.",
    tags: ["A/B tests", "Creative angles", "Kill rules"],
  },
  {
    icon: "⬡",
    title: "Retargeting",
    text: "Bring back people who viewed, messaged or almost bought — usually your cheapest customers.",
    tags: ["Warm audiences", "Catalogue", "Reminders"],
  },
  {
    icon: "▦",
    title: "Clear Reporting",
    text: "One simple weekly report: what was spent, what came back, what I changed and what happens next.",
    tags: ["Weekly report", "Cost per lead", "Next steps"],
  },
];

const work = [
  {
    category: "Local Business",
    client: "Hayat Market — Mogadishu",
    title: "Building a local brand with organic content + paid Facebook ads",
    challenge:
      "A local market that needed to be known, trusted and chosen — not just seen once in the feed.",
    did: [
      "Planned organic content to build trust between campaigns",
      "Ran paid Facebook campaigns to reach nearby buyers",
      "Matched ad messages to what local customers actually ask about",
    ],
    deliverables: ["Paid campaigns", "Organic content", "Brand building"],
    gradient: "linear-gradient(135deg,#0b6e4f,#19b37b)",
    mark: "HM",
  },
  {
    category: "Lead Generation",
    client: "Mogadishu Rents / ReState",
    title: "A lead funnel for houses, apartments and rooms in Mogadishu",
    challenge:
      "Renters and property owners are hard to reach with one generic post. Each side needs a different message and a fast way to enquire.",
    did: [
      "Built the ReState platform and Mogadishu Rents brand presence",
      "Designed listing-led creative: photo first, price and area clear, one-tap enquiry",
      "Set up a broker partner model and a lead pipeline to track every enquiry",
    ],
    deliverables: ["Lead funnel", "Listing creative", "Partner outreach"],
    gradient: "linear-gradient(135deg,#0b1f4d,#1877f2)",
    mark: "MR",
  },
  {
    category: "Creative",
    client: "Skincare UGC — brand outreach",
    title: "Short-form ad creative researched brand by brand",
    challenge:
      "Skincare brands ignore generic pitches. The creative has to feel real, specific and ready to run as an ad.",
    did: [
      "Researched and verified 82 skincare brands before pitching",
      "Used permission-first outreach: pitch the idea, then send the sample",
      "Wrote hooks and UGC scripts built for Facebook, Instagram and TikTok ads",
    ],
    deliverables: ["UGC scripts", "Hooks", "82 brands researched"],
    gradient: "linear-gradient(135deg,#7c3aed,#ec4899)",
    mark: "UGC",
  },
  {
    category: "Creative",
    client: "Gamtec — safety & security",
    title: "Brand identity that makes a technical service easy to trust",
    challenge:
      "Security services sell trust first. The brand had to look professional before any ad could work.",
    did: [
      "Designed logo and brand visuals for a safety and security company",
      "Kept the identity simple, readable and usable across ads and documents",
      "Built the visual base that future campaigns can run on",
    ],
    deliverables: ["Logo design", "Brand visuals", "Ad-ready identity"],
    gradient: "linear-gradient(135deg,#111827,#f59e0b)",
    mark: "G",
  },
];

const adConcepts = [
  {
    label: "Real estate — lead ad",
    headline: "2-bed apartment in Hodan. See photos & price.",
    text: "Tap to message us on WhatsApp and book a viewing today.",
    cta: "Send WhatsApp Message",
    gradient: "linear-gradient(160deg,#0b1f4d 0%,#1877f2 70%,#42a5f5 100%)",
    visual: "⌂",
  },
  {
    label: "Local market — sales ad",
    headline: "Fresh stock every morning. Prices you can check.",
    text: "Order today and pick up in store — no surprises at the till.",
    cta: "Shop Now",
    gradient: "linear-gradient(160deg,#064e3b 0%,#059669 70%,#34d399 100%)",
    visual: "◉",
  },
  {
    label: "Skincare — UGC video ad",
    headline: "“I stopped hiding my skin in photos.”",
    text: "A real 30-second routine, filmed like a customer — not an advert.",
    cta: "Learn More",
    gradient: "linear-gradient(160deg,#581c87 0%,#a855f7 65%,#f472b6 100%)",
    visual: "▶",
  },
];

const process = [
  ["01", "Audit", "I review your page, offer, audience and any past ads. You get honest notes — even if the answer is “fix the offer first.”"],
  ["02", "Offer & Creative", "We sharpen the offer, then I write the hooks, copy and creative angles your customers will actually respond to."],
  ["03", "Launch & Test", "Campaigns go live with a clear test plan: small budgets, several angles, winners identified fast."],
  ["04", "Scale & Report", "Budget moves to what works. You get a simple weekly report and the next test already planned."],
];

const packages = [
  {
    name: "Starter Test",
    price: "$79",
    period: "one-time",
    blurb: "Prove the idea before you spend big.",
    features: ["1 campaign, 1 clear objective", "3 ad angles (copy + creative direction)", "Audience setup", "End-of-test report with next steps"],
    featured: false,
  },
  {
    name: "Growth",
    price: "$199",
    period: "/month",
    blurb: "For businesses ready for steady leads or sales.",
    features: ["Up to 3 campaigns (prospecting + retargeting)", "Fresh creative angles every cycle", "Weekly optimisation", "Simple weekly report"],
    featured: true,
  },
  {
    name: "Creative + Ads",
    price: "$349",
    period: "/month",
    blurb: "Ads plus the content that feeds them.",
    features: ["Everything in Growth", "UGC scripts & short video direction", "Organic content plan", "Landing / WhatsApp funnel advice"],
    featured: false,
  },
];

const faqs = [
  ["How much ad budget do I need to start?", "Enough to get a real test, not a guess. For most local businesses that means a modest daily test budget for 7–14 days. I will tell you the number before we start — and if your budget is too small to learn anything, I will say so."],
  ["Do you guarantee sales?", "No honest advertiser can. What I guarantee is a clear test plan, fast learning, and reporting you can understand — so every dollar teaches us something and winners get scaled."],
  ["Who owns the ad account?", "You do. Always. I work inside your Business Manager so your audiences, data and history stay yours if we ever stop working together."],
  ["What do you need from me?", "Your product or service, your goal (sales, leads, messages), photos or video if you have them, and access to your Facebook Page. I handle the rest."],
  ["Can you write ads in Somali and English?", "Yes. I write ad copy in English and Somali (af-Soomaali), which matters when your buyers think in one language and scroll in the other."],
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: "", business: "", goal: "More leads", message: "" });

  const filters = ["All", "Lead Generation", "Local Business", "Creative"];
  const shown = useMemo(
    () => (filter === "All" ? work : work.filter((w) => w.category === filter)),
    [filter]
  );

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Facebook ads enquiry — ${form.business || form.name || "new project"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nBusiness: ${form.business}\nGoal: ${form.goal}\n\n${form.message}`
  )}`;

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Mohamed Abdullahi Hassan — home">
          <span className="brandMark">M</span>
          <span>
            <strong>Mohamed A. Hassan</strong>
            <small>Facebook &amp; Instagram Ads</small>
          </span>
        </a>
        <button className="menuBtn" onClick={() => setMenu(!menu)} aria-expanded={menu}>
          {menu ? "Close" : "Menu"}
        </button>
        <nav className={menu ? "links open" : "links"}>
          <a href="#work" onClick={() => setMenu(false)}>Work</a>
          <a href="#services" onClick={() => setMenu(false)}>Services</a>
          <a href="#process" onClick={() => setMenu(false)}>Process</a>
          <a href="#packages" onClick={() => setMenu(false)}>Packages</a>
          <a className="navCta" href="#contact" onClick={() => setMenu(false)}>Free ad audit</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="heroText">
          <p className="eyebrow"><span className="dot" /> Available for new ad clients</p>
          <h1>Facebook ads that turn clicks into <span>customers.</span></h1>
          <p className="lead">
            I help local businesses and growing brands get leads and sales from
            Facebook &amp; Instagram — with clear strategy, scroll-stopping creative
            and reporting you can actually understand.
          </p>
          <div className="heroCtas">
            <a className="btn primary" href="#contact">Get a free ad audit →</a>
            <a className="btn ghost" href="#work">See my work</a>
          </div>
          <ul className="trust">
            <li>✓ Your ad account stays yours</li>
            <li>✓ English &amp; Somali ad copy</li>
            <li>✓ No long-term contract</li>
          </ul>
        </div>

        <div className="dashboard" aria-label="Sample campaign reporting view">
          <div className="dashHead">
            <div>
              <strong>Campaign overview</strong>
              <small>Sample reporting view</small>
            </div>
            <span className="live">● Live</span>
          </div>
          <div className="dashCards">
            <div><small>Objective</small><strong>Leads</strong></div>
            <div><small>Best angle</small><strong>UGC video</strong></div>
            <div><small>Next test</small><strong>New hook</strong></div>
          </div>
          <div className="chart" aria-hidden="true">
            {[38, 52, 44, 66, 58, 78, 70, 92].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} className={i === 7 ? "bar hot" : "bar"} />
            ))}
          </div>
          <div className="dashRows">
            <p><span>Prospecting — broad audience</span><b className="ok">Scaling</b></p>
            <p><span>Retargeting — page viewers</span><b className="ok">Running</b></p>
            <p><span>Creative test — 3 new hooks</span><b className="test">Testing</b></p>
          </div>
          <p className="dashNote">Every week you see: spend, results, what changed, what is next.</p>
        </div>
      </section>

      <section className="strip" aria-label="Experience">
        <span>Experience across</span>
        <strong>Hayat Market</strong><i>•</i>
        <strong>Mogadishu Rents / ReState</strong><i>•</i>
        <strong>Gamtec</strong><i>•</i>
        <strong>Skincare UGC</strong><i>•</i>
        <strong>Achelab</strong>
      </section>

      <section className="stats">
        <div><strong>82</strong><span>skincare brands researched before pitching</span></div>
        <div><strong>4+</strong><span>industries: retail, real estate, beauty, security</span></div>
        <div><strong>2</strong><span>languages for ad copy — English &amp; Somali</span></div>
        <div><strong>1</strong><span>clear weekly report. No jargon, no hiding.</span></div>
      </section>

      <section id="work" className="section">
        <p className="eyebrow center">Selected work</p>
        <h2>Real projects, explained simply.</h2>
        <p className="sectionLead">
          No invented numbers. Each project shows the problem, what I did, and
          what you would get if we worked together.
        </p>
        <div className="filters" role="tablist" aria-label="Filter work">
          {filters.map((f) => (
            <button key={f} className={filter === f ? "chip active" : "chip"} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="workGrid">
          {shown.map((w) => (
            <article className="workCard" key={w.client}>
              <div className="workBanner" style={{ background: w.gradient }}>
                <span className="workMark">{w.mark}</span>
                <span className="workCat">{w.category}</span>
              </div>
              <div className="workBody">
                <small>{w.client}</small>
                <h3>{w.title}</h3>
                <p className="challenge"><b>The challenge:</b> {w.challenge}</p>
                <ul>
                  {w.did.map((d) => <li key={d}>✓ {d}</li>)}
                </ul>
                <div className="tags">
                  {w.deliverables.map((d) => <span key={d}>{d}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section tint">
        <p className="eyebrow center">Ad creative</p>
        <h2>What your customers would actually see.</h2>
        <p className="sectionLead">Example concepts in the three formats I build most: lead ads, sales ads and UGC video ads.</p>
        <div className="adGrid">
          {adConcepts.map((a) => (
            <article className="adCard" key={a.label}>
              <div className="adVisual" style={{ background: a.gradient }}>
                <span>{a.visual}</span>
                <small>{a.label}</small>
              </div>
              <div className="adBody">
                <h3>{a.headline}</h3>
                <p>{a.text}</p>
                <span className="adCta">{a.cta}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="section">
        <p className="eyebrow center">Services</p>
        <h2>Everything your ads need. Nothing you don&apos;t.</h2>
        <div className="serviceGrid">
          {services.map((s) => (
            <article className="serviceCard" key={s.title}>
              <span className="serviceIcon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section dark">
        <p className="eyebrow center light">How it works</p>
        <h2>From first call to scaling winners.</h2>
        <div className="processGrid">
          {process.map(([num, title, text]) => (
            <article key={num}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section compare">
        <p className="eyebrow center">Why work with me</p>
        <h2>Agency quality. Freelancer speed and price.</h2>
        <div className="compareGrid">
          <div className="compareCard mutedCard">
            <h3>Typical agency</h3>
            <ul>
              <li>✕ Slow onboarding, many hand-offs</li>
              <li>✕ Reports full of jargon</li>
              <li>✕ Your account, their control</li>
              <li>✕ Long contracts</li>
            </ul>
          </div>
          <div className="compareCard winner">
            <h3>Working with Mohamed</h3>
            <ul>
              <li>✓ You talk directly to the person running your ads</li>
              <li>✓ One clear weekly report: spend, results, next step</li>
              <li>✓ Your ad account and data stay 100% yours</li>
              <li>✓ Start with a small test. Scale only what works.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="packages" className="section tint">
        <p className="eyebrow center">Packages</p>
        <h2>Start small. Scale what works.</h2>
        <p className="sectionLead">Simple, honest pricing. No long-term contract — start with a test, continue only if it works. Your ad budget is separate and paid by you directly to Meta.</p>
        <div className="packageGrid">
          {packages.map((p) => (
            <article className={p.featured ? "packageCard featured" : "packageCard"} key={p.name}>
              {p.featured && <span className="badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="price">{p.price}<span>{p.period}</span></p>
              <p>{p.blurb}</p>
              <ul>{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              <a className={p.featured ? "btn primary full" : "btn ghost full"} href="#contact">
                Start with {p.name}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section faq">
        <p className="eyebrow center">Questions</p>
        <h2>Before you ask, here are the honest answers.</h2>
        <div className="faqList">
          {faqs.map(([q, a], i) => (
            <div className="faqItem" key={q}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                {q}<span>{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="contactText">
          <p className="eyebrow light">Free ad audit</p>
          <h2>Tell me your goal. I&apos;ll tell you the plan.</h2>
          <p>
            Send your business and what you want — more leads, more sales, more
            messages. I will reply with honest first steps, even if we never
            work together.
          </p>
          <p className="contactLinks">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={UPWORK} target="_blank" rel="noreferrer">Hire me on Upwork ↗</a>
          </p>
          <small>Based in Mogadishu, working with clients worldwide.</small>
        </div>
        <form className="contactForm" onSubmit={(e) => { e.preventDefault(); window.location.href = mailto; }}>
          <label>Your name
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ahmed" />
          </label>
          <label>Your business
            <input value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} placeholder="e.g. Clothing shop in Mogadishu" />
          </label>
          <label>Your goal
            <select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}>
              <option>More leads</option>
              <option>More sales</option>
              <option>More WhatsApp messages</option>
              <option>More followers / awareness</option>
              <option>Not sure — advise me</option>
            </select>
          </label>
          <label>Anything else?
            <textarea rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="What do you sell, and who buys it?" />
          </label>
          <button className="btn primary full" type="submit">Send my free audit request →</button>
          <small>Opens your email app with the message ready to send.</small>
        </form>
      </section>

      <footer>
        <strong>Mohamed Abdullahi Hassan</strong>
        <span>Facebook &amp; Instagram Ads • UGC Creative • Lead Generation</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
