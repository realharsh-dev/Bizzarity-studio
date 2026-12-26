/* Bizzarity Journal — article data (single source of truth) */
window.BIZZARITY_POSTS = [
  {
    slug: "how-much-should-a-website-cost",
    title: "How much should a serious website cost in 2027?",
    dek: "A plain-English breakdown of what you are actually paying for — and where the real difference between a $3k site and a $30k site lives.",
    category: "Strategy",
    categorySlug: "strategy",
    date: "Dec 18, 2026",
    dateISO: "2026-12-18",
    readTime: "8 min read",
    author: "arjun",
    cover: "assets/img/cover-cost.svg",
    coverAlt: "Abstract illustration of layered pricing cards in lime, cobalt and cream on a dark background",
    featured: true,
    body: `
      <p class="lead">Ask ten agencies what a website costs and you will get ten numbers and eleven opinions. Ask what the website needs to <em>do</em>, and the conversation gets much simpler. A website price is really a scope story: how much thinking, design, engineering and care goes into turning a business goal into something people can use.</p>
      <p>At Bizzarity, we have quoted everything from a two-week launch sprint to a six-month product build. The range shocks people. So here is the honest version of what sits behind the invoice.</p>
      <h2>The price tag is a scope story</h2>
      <p>When someone tells you a website costs $3,000 or $30,000, they are not really talking about pages. They are talking about how many unknowns the team has agreed to solve, how much original thinking is required, and how many people need to say yes before launch.</p>
      <p>A five-page brochure site with a clear brief is a different job from replatforming an online store with 400 products, three languages and an ERP integration. Both can be built well. They should never cost the same.</p>
      <h2>What you are actually paying for</h2>
      <p>A professional web build has five cost centres. When a quote looks suspiciously low, one of them has usually been quietly removed.</p>
      <ul>
        <li><strong>Strategy and discovery.</strong> Understanding your customers, auditing what exists, defining what the site must achieve and what it must not become.</li>
        <li><strong>Design.</strong> Information architecture, wireframes, visual direction, interaction details and a responsive system that still looks intentional on a 390px screen.</li>
        <li><strong>Engineering.</strong> Clean front-end build, content modelling, integrations, accessibility, analytics, performance budgets and testing on real devices.</li>
        <li><strong>Content.</strong> Editing copy, preparing images, structuring pages, writing metadata and making sure the site launches with more than lorem ipsum.</li>
        <li><strong>Launch and care.</strong> Migration, redirects, QA, training, monitoring and the first few months of improvements after real visitors arrive.</li>
      </ul>
      <div class="callout">
        <p class="callout-title">Rule of thumb</p>
        <p>If a proposal lists deliverables but not outcomes, ask what success looks like 90 days after launch. If nobody can answer, the scope is not finished.</p>
      </div>
      <h2>Three realistic tiers</h2>
      <p>Prices vary by market and team size, but most serious small-business projects fall into one of three buckets.</p>
      <h3>1. The focused launch — roughly $4k–$8k</h3>
      <p>A tight timeline of three to five weeks, one or two decision-makers, a handful of well-planned templates and a modern hosted CMS. This works brilliantly when your positioning is already clear and you need a credible, fast site without a committee.</p>
      <h3>2. The custom studio site — roughly $12k–$30k</h3>
      <p>Original design, a proper discovery phase, custom components, copy support, refined motion, integrations and a considered launch. Most established businesses hiring a studio land here. You are paying for attention and for decisions that save you rework later.</p>
      <h3>3. The product-grade build — $35k and up</h3>
      <p>Customer portals, e-commerce with complex rules, multi-market sites, authenticated dashboards or design systems shared across several teams. These projects need ongoing product thinking and engineering, not just a website.</p>
      <h2>Where corners should never be cut</h2>
      <p>There are places to trim a budget: a simpler animation, fewer template variants, launching with six strong pages instead of twelve average ones. There are also places where saving $1,000 today costs $10,000 later.</p>
      <ul>
        <li><strong>Accessibility and semantic HTML.</strong> Retrofitting them is painful and expensive.</li>
        <li><strong>Performance.</strong> A beautiful site that takes seven seconds to load is an expensive brochure.</li>
        <li><strong>Content modelling.</strong> If your team cannot update the site without calling a developer, you bought a PDF, not a website.</li>
        <li><strong>Analytics and measurement.</strong> You cannot improve what you never set up to see.</li>
      </ul>
      <h2>So what should you budget?</h2>
      <p>Start with the value of the outcome. If a refreshed site helps you close two extra clients a year, the maths is straightforward. Then ask what level of craft and certainty you need to get there. A good studio will help you phase the work: launch the essential version, measure it for a quarter, then invest in the next highest-impact improvement.</p>
      <p>Be wary of both extremes. The cheapest quote often assumes you will write the content, accept a template design and coordinate the launch yourself. The most expensive quote is not automatically the most strategic one.</p>
      <h2>The bottom line</h2>
      <p>A serious website is not a commodity, but it is not a mystery either. Ask for a clear scope, named people, a timeline with decision points, and a plan for what happens after launch. The right partner will welcome the questions.</p>
    `
  },
  {
    slug: "speed-is-a-brand-feature",
    title: "Speed is a brand feature",
    dek: "Your visitors will not remember your hero animation. They will remember waiting for it. A practical guide to Core Web Vitals that makes your site feel effortless.",
    category: "Development",
    categorySlug: "development",
    date: "Dec 9, 2026",
    dateISO: "2026-12-09",
    readTime: "7 min read",
    author: "arjun",
    cover: "assets/img/cover-speed.svg",
    coverAlt: "Abstract speed gauge in lime and white cutting across a cobalt blue field",
    body: `
      <p class="lead">Every brand wants to feel premium. Few things undercut that feeling faster than a page that hesitates. Speed is not a technical vanity metric — it is the first impression your website makes, before anyone reads a word.</p>
      <p>The good news: fast is rarely about clever tricks. It is mostly about discipline.</p>
      <h2>What Core Web Vitals actually measure</h2>
      <p>Google's three headline metrics map surprisingly well to how people experience a page:</p>
      <ul>
        <li><strong>Largest Contentful Paint (LCP)</strong> — how long until the main thing on screen appears. Aim for 2.5 seconds or less.</li>
        <li><strong>Interaction to Next Paint (INP)</strong> — how quickly the page responds when someone taps or clicks. Aim for 200ms or less.</li>
        <li><strong>Cumulative Layout Shift (CLS)</strong> — how much the content jumps around while loading. Aim for 0.1 or less.</li>
      </ul>
      <p>Search is not the only reason to care. Every 100ms of improvement shows up in conversion. But the real argument is simpler: fast feels trustworthy.</p>
      <h2>Start with the biggest picture on the page</h2>
      <p>Most slow sites are slow because of one or two heavy assets. Before touching code, open the network tab and sort by size. You will usually find the same suspects.</p>
      <h3>Images</h3>
      <p>Serve modern formats such as AVIF or WebP, set explicit <code>width</code> and <code>height</code> attributes, and let the browser choose an appropriate size with <code>srcset</code>. A 2MB hero photo is not "high resolution"; it is a tax.</p>
      <h3>Fonts</h3>
      <p>Use <code>font-display: swap</code>, self-host your font files, subset them, and preload only the one or two weights used above the fold. Every extra weight is another request racing your headline.</p>
      <h3>Video and motion</h3>
      <p>Background video can look fantastic, but it needs rules. Compress it hard, keep it short, serve a poster image, use <code>preload="metadata"</code>, and pause it when it is off-screen or when the visitor prefers reduced motion. If the video fails, the page should still look intentional.</p>
      <pre><code>&lt;video autoplay muted loop playsinline preload="metadata"
       poster="hero-poster.jpg"&gt;
  &lt;source src="hero.mp4" type="video/mp4"&gt;
&lt;/video&gt;</code></pre>
      <h2>Keep the main thread quiet</h2>
      <p>JavaScript is usually the reason a page looks loaded but refuses to respond. Ship less of it. Prefer server-rendered HTML for content, load third-party scripts after the essentials, and audit your tag manager every quarter. That chat widget from 2024? It is probably still loading three libraries.</p>
      <div class="callout">
        <p class="callout-title">Performance budget</p>
        <p>Agree on limits before design begins: under 150KB of JavaScript on first load, under 900KB total for the heaviest page, and LCP under 2.5s on a mid-range phone. Budgets turn performance from a cleanup task into a design constraint.</p>
      </div>
      <h2>Measure on devices people actually use</h2>
      <p>Your laptop on office Wi-Fi is a fantasy. Test on a mid-range Android over throttled 4G. Use Lighthouse for lab diagnostics, then check real-user data in Chrome UX Report or your analytics platform. Field data tells you what happened; lab data helps you work out why.</p>
      <h2>Make it part of every release</h2>
      <p>The fastest sites are not the ones that ran one heroic optimisation sprint. They are the ones that never let performance regress. Add a check to pull requests. Look at Core Web Vitals in your weekly numbers. Treat a slow page with the same urgency as a broken link.</p>
      <p>Speed is not the opposite of craft. It is part of it. When a site loads instantly and responds without friction, visitors relax. That is the moment your brand actually begins.</p>
    `
  },
  {
    slug: "homepage-has-eight-seconds",
    title: "Your homepage has eight seconds. Here's how to use them.",
    dek: "Most visitors decide whether to stay before they scroll. A practical framework for structuring a homepage that answers the right questions in the right order.",
    category: "Design",
    categorySlug: "design",
    date: "Nov 25, 2026",
    dateISO: "2026-11-25",
    readTime: "6 min read",
    author: "sofia",
    cover: "assets/img/cover-homepage.svg",
    coverAlt: "Editorial abstract layout with a large numeral eight in cream, orange and cobalt shapes",
    body: `
      <p class="lead">We have all been told visitors scan. What is less discussed is what they are scanning <em>for</em>. On a homepage, people arrive with four quiet questions. If the page answers them quickly, they scroll. If it makes them work, they leave.</p>
      <h2>The four questions every visitor is asking</h2>
      <ol>
        <li><strong>What is this?</strong> Can I tell within three seconds what you offer and who it is for?</li>
        <li><strong>Is it for me?</strong> Does this speak to a problem I recognise, in language I use?</li>
        <li><strong>Why should I believe you?</strong> Is there evidence — work, numbers, names, a clear point of view?</li>
        <li><strong>What do I do next?</strong> Is the next step obvious, and does it feel low-risk?</li>
      </ol>
      <p>Eight seconds is roughly how long it takes to answer all four. It is not much. That is why hierarchy matters more than decoration.</p>
      <h2>The top of the page is a promise, not a poem</h2>
      <p>The hero section has one job: state the promise clearly enough that the right person wants to keep reading. Clever wordplay that requires a scroll to decode is a tax on attention.</p>
      <p>A strong hero usually has four parts: a specific headline, one clarifying sentence, a single primary action and a visual that makes the offer feel real. A secondary action is fine, but if everything is emphasised, nothing is.</p>
      <div class="callout">
        <p class="callout-title">A quick test</p>
        <p>Show your homepage to someone outside your company for five seconds, hide it, and ask what the company does and who it helps. If they cannot answer, the hero is not finished.</p>
      </div>
      <h2>Structure beats decoration</h2>
      <p>Once the promise is clear, the rest of the homepage should read like a well-argued case. Each section answers the next natural question.</p>
      <ul>
        <li><strong>Proof</strong> — selected work, outcomes, recognisable clients or a sharp testimonial.</li>
        <li><strong>Capabilities</strong> — what you actually do, written in outcomes rather than job titles.</li>
        <li><strong>Approach</strong> — how working with you feels. This is where you reduce perceived risk.</li>
        <li><strong>Humanity</strong> — the people, the voice, the values that are genuinely yours.</li>
        <li><strong>Invitation</strong> — a specific call to action with a clear sense of what happens next.</li>
      </ul>
      <p>Notice what is not on the list: a carousel of ten services, an auto-playing testimonial slider, a wall of logos from 2014. Not every section deserves prime real estate. A homepage is an edit, not an archive.</p>
      <h2>Specificity creates rhythm</h2>
      <p>Generic homepages all share the same rhythm: big claim, three identical feature cards, stock photo of people at a laptop, logo strip, footer. It is safe, and it is forgettable.</p>
      <p>Try varying the density. Pair one oversized statement with a small, precise caption. Follow a dense case study with a moment of white space. Let one idea take up a whole screen. Rhythm is what turns a list of sections into an experience.</p>
      <h2>Write copy that sounds like a person</h2>
      <p>Read your homepage aloud. If you would never say those sentences to a client over coffee, rewrite them. "We partner with ambitious brands to unlock their digital potential" sounds like everyone. "We design and build fast websites that help small teams look bigger and sell better" sounds like someone.</p>
      <p>Use short sentences. Name the outcome. Cut every adjective that is doing the work of a noun. If you cannot explain a phrase to a smart twelve-year-old, it is probably hiding a vague idea.</p>
      <h2>Design the exit as carefully as the entrance</h2>
      <p>The bottom of your homepage deserves as much attention as the top. Many sites end with a generic "Get in touch" form and no reassurance. Tell visitors exactly what happens when they reach out, how quickly you reply and what you need from them. The fewer unknowns, the more likely they are to act.</p>
      <p>Eight seconds is not much. But get the order right, and those eight seconds buy you the next two minutes.</p>
    `
  },
  {
    slug: "seo-for-humans",
    title: "SEO for humans: the boring playbook that still wins",
    dek: "No secret hacks, no keyword stuffing. Just the reliable fundamentals that help search engines — and actual people — find and choose your business.",
    category: "SEO",
    categorySlug: "seo",
    date: "Nov 12, 2026",
    dateISO: "2026-11-12",
    readTime: "9 min read",
    author: "daniel",
    cover: "assets/img/cover-seo.svg",
    coverAlt: "Lime magnifying glass over a dotted grid with rising bars on a deep green background",
    body: `
      <p class="lead">Search engine optimisation has a reputation problem. It conjures images of keyword-stuffed landing pages and mysterious algorithm updates. In practice, sustainable SEO is refreshingly dull: be clear about what you do, publish useful things, make your site technically solid and earn trust over time.</p>
      <h2>Ranking is a byproduct of being useful</h2>
      <p>Search engines want to show the best available answer to a question. Your job is not to trick them into thinking you are the best answer. It is to actually be the best answer for a specific set of questions, then remove every technical obstacle between you and the person asking.</p>
      <p>That reframing changes what you work on. Instead of chasing a keyword volume spreadsheet, you start with real customer questions.</p>
      <h2>Start with intent, not keywords</h2>
      <p>Every search has an intent behind it. Someone typing "best coffee subscription" wants to compare options. Someone typing "how to store coffee beans" wants to learn. Someone typing "northwind coffee" already knows what they want.</p>
      <p>Map your pages to those intents. A commercial page should help someone choose. A guide should genuinely teach. A comparison should be honest about trade-offs. When a page tries to do all three at once, it usually does none of them well.</p>
      <ul>
        <li><strong>One page, one job.</strong> Give each important page a clear topic and a clear next step.</li>
        <li><strong>Write the way people ask.</strong> Use the phrases customers actually use in emails and sales calls, not industry jargon.</li>
        <li><strong>Answer the follow-up question.</strong> The best pages anticipate what someone will wonder next and answer it before they hit back.</li>
      </ul>
      <h2>The technical basics that still matter</h2>
      <p>Most technical SEO is about removing ambiguity. Help crawlers understand what each page is, how pages relate and which version is canonical.</p>
      <ol>
        <li><strong>Titles and descriptions.</strong> Unique, descriptive, written for clicks rather than stuffed with keywords.</li>
        <li><strong>One clear H1.</strong> Followed by a logical heading structure that mirrors the content.</li>
        <li><strong>Clean URLs and internal links.</strong> Descriptive slugs, sensible hierarchy and links from related pages using meaningful anchor text.</li>
        <li><strong>Structured data.</strong> Organization, Article, Product or FAQ markup where it genuinely applies.</li>
        <li><strong>Sitemap and robots.</strong> Submit an accurate XML sitemap. Keep staging environments out of the index.</li>
        <li><strong>Speed and mobile usability.</strong> Core Web Vitals are part of the experience. Treat them that way.</li>
      </ol>
      <div class="callout">
        <p class="callout-title">Pre-launch SEO checklist</p>
        <p>One H1 per page, unique titles and descriptions, working canonical tags, a human-readable sitemap, no accidental <code>noindex</code> tags, and a redirect map for every old URL that mattered.</p>
      </div>
      <h2>Content that earns links and trust</h2>
      <p>Backlinks still matter, but the reliable way to earn them is to publish something worth referencing. That usually means original experience, real numbers, a strong opinion or genuinely better explanation than what already ranks.</p>
      <p>Before writing a new article, search the phrase yourself. If the first page is already excellent, do you have something meaningfully different to add? If not, improve an existing page instead. Updating a strong page often beats publishing a thin new one.</p>
      <h2>Local and brand searches are free wins</h2>
      <p>Make sure your company name, address and contact details are consistent everywhere. Keep your Google Business Profile complete if you serve a local market. Publish a real About page with real people. Brand searches are often the highest-converting traffic you will ever get, and they are surprisingly easy to lose through neglect.</p>
      <h2>Measure what matters</h2>
      <p>Rankings are a diagnostic, not a business result. Track qualified organic traffic, conversions from organic landing pages, and the queries where you are gaining or losing visibility. A page that ranks third for a high-intent phrase can be worth more than a page ranking first for something nobody buys.</p>
      <p>Give it time. Most content takes three to six months to find its level. Publish consistently, update what works, prune what does not, and resist the urge to rebuild your site every time an algorithm update makes headlines.</p>
      <p>The boring playbook is slower to start and much harder to lose. That is the point.</p>
    `
  },
  {
    slug: "choosing-a-cms-without-chaos",
    title: "Choosing a CMS without the chaos",
    dek: "Headless? Hosted? WordPress? The right content management system depends on who edits your site — not on what looks good in a conference talk.",
    category: "Development",
    categorySlug: "development",
    date: "Oct 28, 2026",
    dateISO: "2026-10-28",
    readTime: "7 min read",
    author: "arjun",
    cover: "assets/img/cover-cms.svg",
    coverAlt: "Branching node diagram with violet, cream and lime blocks connected by thin lines",
    body: `
      <p class="lead">The CMS debate is one of the most over-engineered decisions in web development. Teams spend weeks comparing feature matrices while the real question sits unasked: who is going to update this thing every week, and what do they need to do their job without fear?</p>
      <h2>Start with the editors, not the stack</h2>
      <p>Before comparing platforms, write down three real scenarios. For example: "Priya publishes a new case study on Tuesday, swaps the hero image and adds two testimonials." Or: "The ops team updates seasonal pricing across forty product pages." Or: "Nobody touches the site between launches except to fix a typo."</p>
      <p>Each scenario points to a different answer. A site updated twice a year may not need a CMS at all. A marketing team publishing daily needs an editor experience that feels effortless.</p>
      <h2>The four options you are really choosing between</h2>
      <h3>1. Git-based or hosted content</h3>
      <p>Tools like Sanity, Contentful, Storyblok or a Markdown-based setup. Content lives in a structured model and is delivered through an API. This is our default for marketing sites that need speed, flexibility and a clean separation between content and presentation. The trade-off is that someone needs to model the content properly up front.</p>
      <h3>2. WordPress</h3>
      <p>Still a sensible choice when your team already knows it, you need a huge plugin ecosystem or you are launching a content-heavy publication on a tight budget. It is also the platform most likely to be neglected until it becomes a security risk. If you choose WordPress, budget for ongoing updates and a lean plugin list.</p>
      <h3>3. E-commerce platforms</h3>
      <p>Shopify remains the default for direct-to-consumer brands because it handles the hard parts — payments, tax, inventory, shipping — so you can focus on merchandising and conversion. A headless front end can be layered on top if the brand experience demands it, but only when the commercial case is clear.</p>
      <h3>4. A custom admin</h3>
      <p>Sometimes the "content" is really product data: bookings, dashboards, member directories. A tailored admin panel is worth building when your team's workflow is the product. It is rarely worth it for a standard marketing site.</p>
      <div class="callout">
        <p class="callout-title">A useful rule</p>
        <p>Choose the least powerful tool that makes your editors independent. Every feature you do not need is something you do not have to maintain, secure or explain at handover.</p>
      </div>
      <h2>Questions that make the decision obvious</h2>
      <ul>
        <li><strong>How often will content change?</strong> Daily publishing and annual brochure updates need very different ergonomics.</li>
        <li><strong>Who updates it?</strong> If it is not a full-time marketer, the interface must be forgiving and well documented.</li>
        <li><strong>What has to connect?</strong> CRM, analytics, payment, search, translation or personalisation can narrow the field quickly.</li>
        <li><strong>What is your risk appetite?</strong> Self-hosted platforms give freedom and responsibility. Managed platforms trade some flexibility for reliability.</li>
        <li><strong>How long will this site live?</strong> A two-year campaign site and a ten-year company platform need different foundations.</li>
      </ul>
      <h2>Content modelling is the real work</h2>
      <p>The platform matters far less than how you structure your content. A simple, consistent model — pages, posts, authors, categories, reusable blocks — makes editing easy and design flexible. A chaotic model with thirty custom fields per page will frustrate everyone no matter how pretty the CMS dashboard looks.</p>
      <p>At Bizzarity, we sketch the content types and fields on paper before writing any code. If an editor can predict where everything lives after five minutes of training, the model is working.</p>
      <h2>Do not forget the handover</h2>
      <p>Ask every vendor what happens on day 31. You should receive a content guide, short training videos for common tasks, clear ownership of all accounts and a sensible editing workflow. A CMS your team is afraid to open is not much better than no CMS at all.</p>
      <p>Choose for the people who will use it every week. The rest is mostly details.</p>
    `
  },
  {
    slug: "design-systems-for-small-teams",
    title: "Design systems aren't just for big teams",
    dek: "You do not need a dedicated platform team to benefit from consistency. Here is the lightweight design system we set up for almost every project.",
    category: "Design",
    categorySlug: "design",
    date: "Oct 14, 2026",
    dateISO: "2026-10-14",
    readTime: "6 min read",
    author: "sofia",
    cover: "assets/img/cover-system.svg",
    coverAlt: "Playful design system components, colour swatches and buttons arranged on cream paper",
    body: `
      <p class="lead">The phrase "design system" makes small teams picture a 200-page documentation site and a budget that only enterprises can justify. In reality, the most valuable parts of a design system are simple, cheap and immediately useful.</p>
      <p>A design system is not a library of components for its own sake. It is a shared set of decisions so that every new page does not require reinventing buttons, spacing, type and colour.</p>
      <h2>What a small design system actually is</h2>
      <p>For most teams we work with, it fits on one page:</p>
      <ul>
        <li>A small set of colour tokens with clear roles.</li>
        <li>A type scale with three to five sizes actually in use.</li>
        <li>A spacing scale based on a consistent increment.</li>
        <li>A handful of reusable components: button, link, card, form field, section heading.</li>
        <li>Two or three page templates that show how those pieces combine.</li>
      </ul>
      <p>That is it. If a new team member can look at it and make a page that feels consistent with the rest of the site, it is doing its job.</p>
      <h2>Start with tokens, not components</h2>
      <p>Tokens are simply named decisions. <code>--ink</code> instead of <code>#0B0D10</code>. <code>--space-6</code> instead of <code>24px</code>. <code>--accent</code> instead of a different lime every time someone opens Figma.</p>
      <p>Once the tokens are defined, consistency becomes the path of least resistance. Changing the brand accent later is a one-line edit rather than a scavenger hunt.</p>
      <pre><code>:root {
  --ink: #080a0d;
  --paper: #f3f0e8;
  --accent: #c9f24d;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-card: 1.5rem;
}</code></pre>
      <div class="callout">
        <p class="callout-title">Fewer options, better work</p>
        <p>A good system removes decisions that do not need to be made again. Three button styles used consistently look more confident than twelve variations used once each.</p>
      </div>
      <h2>Components should earn their place</h2>
      <p>Do not build a component until you have used the pattern at least twice, and there is a clear reason to keep it consistent. A card with three variations for one page is not a component; it is page markup. A button used on every page is a component.</p>
      <p>Name components by what they are for, not what they look like. "Primary action" ages better than "lime pill button". When the brand evolves, the name still makes sense.</p>
      <h2>Document decisions, not everything</h2>
      <p>The most useful documentation answers "why", not just "what". Why is this button lime and not blue? Because lime is reserved for the single most important action on any screen. Why is body text 18px? Because most visitors read on phones, and longer line lengths at that size tested best.</p>
      <p>Keep examples real. A page showing every heading size is less useful than a single example of a well-composed section using them together.</p>
      <h2>The payoff shows up in month two</h2>
      <p>The first time you add a new landing page, you will notice it: no debates about padding, no almost-matching shades of grey, no accidental fourth font weight. New pages feel like the same product because they are built from the same decisions.</p>
      <p>Start small. Define the tokens. Use them everywhere. Add components only as they prove useful. A design system is not a big-team luxury — it is simply how a small team stays fast without becoming messy.</p>
    `
  },
  {
    slug: "five-things-we-learned-shipping-40-websites",
    title: "Five things we learned shipping 40 websites",
    dek: "A few honest notes from our first four years in business — about briefs, content, feedback, launches and why small teams win on attention.",
    category: "Studio Life",
    categorySlug: "studio-life",
    date: "Sep 30, 2026",
    dateISO: "2026-09-30",
    readTime: "5 min read",
    author: "priya",
    cover: "assets/img/cover-studio.svg",
    coverAlt: "Coral poster with stacked cream and ink cards and a sparkle, celebrating forty launches",
    body: `
      <p class="lead">Four years ago, Bizzarity was three people, a shared Notion page and one very optimistic spreadsheet. This month we shipped our fortieth website. We are still a small team, still slightly surprised by the calendar, and still learning. Here are the five lessons that have shaped how we work.</p>
      <h2>1. The brief is rarely the problem</h2>
      <p>Clients usually arrive with a clear symptom: the site feels dated, leads are down, sales hates sending the link. They often arrive with a prescribed solution too. Our most valuable work happens in the first week, when we dig past both to understand what is really going on.</p>
      <p>The real problem might be that three different audiences are landing on the same homepage. Or that the product has outgrown its story. Or that nobody can update the site without a developer. Solve for that, and the design brief almost writes itself.</p>
      <h2>2. Content is the project</h2>
      <p>A website with placeholder copy is a wireframe wearing a nice font. Every time a project ran late, we could trace it back to content decisions that were still open. The fix was not a better project manager; it was treating content as a first-class deliverable with its own deadline, drafts and feedback rounds.</p>
      <p>Now we start messaging work in week one, not week four. Words and design shape each other. Waiting until the layouts are frozen makes both worse.</p>
      <h2>3. One decision-maker beats five reviewers</h2>
      <p>Feedback is essential. Committee feedback is where good ideas go to become beige. The best projects have one or two people who can say "yes, ship it" and a small group of advisers who review early and clearly.</p>
      <p>We ask every client to nominate a decision-maker before kickoff. It is not about silencing other voices. It is about giving those voices a useful moment to be heard instead of trickling in contradictory notes two days before launch.</p>
      <div class="callout">
        <p class="callout-title">What we ask on day one</p>
        <p>Who signs off? What does success look like in 90 days? What can we launch without? Three answers that prevent most surprises.</p>
      </div>
      <h2>4. Launch is a milestone, not a finish line</h2>
      <p>We used to spend months polishing for launch day, then hand over the keys and wave goodbye. Now we plan the first ninety days after launch as part of the engagement: watch recordings, read the analytics, talk to the sales team, fix the friction nobody predicted.</p>
      <p>Launch reveals the truth. A huge headline that tested well in a deck may confuse real visitors. A page nobody thought important may become the second most-visited page on the site. The teams that keep improving after launch get the compounding returns.</p>
      <h2>5. Small teams win on attention</h2>
      <p>We will never be the cheapest option. We are not trying to be the biggest either. What we can offer is senior people who stay with the project from first call to final handover, remember why every decision was made, and care enough to sweat the details.</p>
      <p>A small team cannot take every project. That constraint is a gift: it means we choose work we believe in, with people we enjoy building alongside. Forty launches in, that still feels like the right trade.</p>
      <p>Thank you to every client who trusted us with their corner of the internet. We are just getting started.</p>
    `
  }
];

window.BIZZARITY_AUTHORS = {
  arjun: { name: "Arjun Mehta", role: "Founder & Lead Developer", initials: "AM", color: "#5A7CFF" },
  sofia: { name: "Sofia Reyes", role: "Design Director", initials: "SR", color: "#FF7A59" },
  daniel: { name: "Daniel Okafor", role: "Strategy & SEO Lead", initials: "DO", color: "#C9F24D" },
  priya: { name: "Priya Nair", role: "Content & Studio Manager", initials: "PN", color: "#9F7AEA" }
};
