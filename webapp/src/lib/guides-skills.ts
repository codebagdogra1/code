// Skill guides: one per skill people search for by name (Tally, coding, graphic
// design, Excel, digital marketing, ChatGPT). Each is useful on its own first,
// then says plainly which CODE course covers the skill and how far. Where CODE
// has no separate course for a skill, the guide says so.
//
// Same rules as guides.ts: no fees, no placement claims, no student counts, no
// competitor names; durations come from the database through the context.

import type { Guide } from "./guides";

const PUBLISHED = "2026-12-25";

const WHERE =
  "CODE is on Lokenath Nagar Road, Bagdogra, near K1 Fitness Gym: about 10 km from Siliguri Junction, 5 km from Matigara and 2 km from Bagdogra Airport. Classes run Monday to Saturday between 11 AM and 9 PM and are explained in Bengali, Hindi or English.";

export const SKILL_GUIDES: Guide[] = [
  {
    slug: "tally-and-accounting-course-siliguri-bagdogra",
    title: "Tally course in Siliguri or Bagdogra: what to learn, and what DCA covers",
    seoTitle: "Tally Course in Siliguri & Bagdogra: What to Learn",
    metaDescription:
      "What a Tally course should teach: vouchers, GST invoices, stock and reports, with the shortcut keys. Plus what CODE's DCA covers and what to ask first.",
    description:
      "What a useful Tally course teaches, which voucher to use for everyday shop transactions, the reports an owner reads, and how the accounting module in DCA and ADCA at CODE, Bagdogra fits in.",
    tldr: ({ d }) =>
      `A useful Tally course teaches six things: setting up a company, creating ledgers, entering vouchers, making GST invoices, keeping stock, and reading reports such as the trial balance and profit and loss. CODE in Bagdogra does not run a separate Tally course. Computerised accounting fundamentals (vouchers, ledgers, invoices and reports) are a module of DCA (${d("DCA")}) and ADCA (${d("ADCA")}); ask at the desk which package the current batch practises on.`,
    published: PUBLISHED,
    updated: PUBLISHED,
    courses: ["DCA", "ADCA"],
    body: ({ d, c }) => [
      { type: "h2", text: "What should a Tally course teach?" },
      {
        type: "table",
        caption: "The six parts of everyday Tally work",
        head: ["Topic", "What you should be able to do afterwards"],
        rows: [
          ["Company setup", "Create a company with the right financial year, address and GST details"],
          ["Ledgers and groups", "Open an account for each customer, supplier, bank and expense, in the correct group"],
          ["Vouchers", "Record a sale, purchase, payment, receipt and transfer without help"],
          ["GST invoices", "Make a tax invoice with GSTIN, HSN or SAC code and the correct tax split"],
          ["Stock", "Add items and units, and see what is left after sales"],
          ["Reports", "Open the day book, trial balance, profit and loss, balance sheet and outstanding bills, and explain them"],
        ],
      },
      { type: "h2", text: "Which voucher do I use in Tally?" },
      {
        type: "p",
        text: "Choosing the voucher is where most beginners get stuck. Ask what moved: goods, money in, money out, or money between your own accounts.",
      },
      {
        type: "table",
        caption: "TallyPrime vouchers with everyday examples",
        head: ["Voucher", "Key", "Example from a local shop"],
        rows: [
          ["Contra", "F4", "You deposit the day's cash in the bank"],
          ["Payment", "F5", "You pay the electricity bill or a supplier"],
          ["Receipt", "F6", "A customer clears last month's dues"],
          ["Journal", "F7", "You record depreciation or correct an entry"],
          ["Sales", "F8", "You sell goods, for cash or on credit"],
          ["Purchase", "F9", "You buy stock from a Siliguri wholesaler"],
        ],
      },
      { type: "h2", text: "Do I need a commerce background to learn Tally?" },
      {
        type: "p",
        text: "No. You need to be comfortable with a keyboard and with adding up a bill. A commerce student will know debit and credit already; everyone else learns it by entering vouchers and seeing where the numbers go. If you have not used a computer much, begin with " + c("CCA") + ".",
      },
      { type: "h2", text: "What does CODE teach?" },
      {
        type: "ul",
        items: [
          `${c("DCA", "DCA")} (${d("DCA")}) includes computerised accounting fundamentals alongside advanced Word and Excel. It suits office, billing and accounts-assistant work.`,
          `${c("ADCA", "ADCA")} (${d("ADCA")}) includes the same accounting content and adds programming, databases and web basics.`,
          "There is no stand-alone Tally course on the list today. If Tally is the only thing you want, tell us on WhatsApp before you enrol so we can say honestly whether the current batch fits.",
        ],
      },
      { type: "h2", text: "How to check any Tally class before you pay" },
      {
        type: "ol",
        items: [
          "Ask which version is taught. Businesses now use TallyPrime; older notes still show Tally.ERP 9 screens.",
          "Ask whether you will enter a full month of bills for one sample business. Entering ten vouchers is a demonstration, not practice.",
          "Ask whether GST invoices and returns-related reports are included or cost extra.",
          "Ask who issues the certificate. An institute's certificate and a certification from Tally's own education arm are different things.",
        ],
      },
      { type: "h2", text: "Where the classes are" },
      { type: "p", text: WHERE },
      {
        type: "faq",
        items: [
          { q: "Is there a Tally course at CODE in Bagdogra?", a: "Not as a separate course. Computerised accounting fundamentals (vouchers, ledgers, invoices and reports) are part of DCA and ADCA. Ask at the desk which accounting package the current batch practises on." },
          { q: "What is the difference between Tally.ERP 9 and TallyPrime?", a: "They are versions of the same accounting software. TallyPrime is the newer one, with a simpler menu and a Go To search. The accounting ideas and most voucher keys are the same, so skills carry over." },
          { q: "Is Excel enough, or do I need Tally?", a: "Excel is enough for a simple expense list. Once you have GST invoices, credit customers and stock, accounting software is safer because one entry updates every report. Most accounts jobs expect both." },
          { q: "Which computer course is best for an accounts assistant job?", a: "One that covers both spreadsheets and accounting software. At CODE that is DCA, which teaches advanced Excel and computerised accounting fundamentals together." },
        ],
      },
    ],
  },

  {
    slug: "learn-coding-python-c-siliguri-bagdogra",
    title: "Coding classes in Siliguri and Bagdogra: which language to learn first",
    seoTitle: "Coding Classes in Siliguri: Python, C or JavaScript?",
    metaDescription:
      "Python, C or JavaScript: which to learn first, five beginner programs to try, and which CODE course in Bagdogra, near Siliguri, teaches each one.",
    description:
      "How a beginner should choose between Python, C and JavaScript, what to build in the first weeks, and which course at CODE, Bagdogra teaches each language.",
    tldr: ({ d }) =>
      `Learn Python first if you want the gentlest start or an interest in data and AI. Learn C first if you are preparing for engineering or BCA. Learn JavaScript, after HTML and CSS, if you want to build websites. At CODE in Bagdogra, near Siliguri, C or Python fundamentals are taught in ADCA (${d("ADCA")}) and JavaScript in Web Design — Basic (${d("Web Design Basic")}) and Advanced (${d("Web Design Advanced")}), in person at a computer.`,
    published: PUBLISHED,
    updated: PUBLISHED,
    courses: ["ADCA", "Web Design Basic", "Web Design Advanced"],
    body: ({ d, c }) => [
      { type: "h2", text: "Python, C or JavaScript: which should I learn first?" },
      {
        type: "table",
        caption: "Three first languages compared",
        head: ["", "Python", "C", "JavaScript"],
        rows: [
          ["Feels like", "Close to plain English", "Strict; every detail matters", "Instant results in the browser"],
          ["Good for", "Automation, data, AI, school projects", "Engineering, BCA, understanding memory", "Websites and web apps"],
          ["First visible result", "Text on a screen, in minutes", "Text on a screen, after compiling", "A web page that reacts to a click"],
          ["Learn before it", "Nothing", "Nothing", "HTML and CSS"],
          ["Course at CODE", c("ADCA", "ADCA"), c("ADCA", "ADCA"), `${c("Web Design Basic", "Web Design — Basic")}, then ${c("Web Design Advanced", "Advanced")}`],
        ],
      },
      {
        type: "p",
        text: "The second language is always easier. Variables, conditions, loops and functions work the same way in all three, so a wrong first choice costs you very little. Stopping after two weeks costs you everything.",
      },
      { type: "h2", text: "Five programs to write in your first month" },
      {
        type: "ol",
        items: [
          "**Bill total.** Enter prices one by one and print the sum. You learn variables and loops.",
          "**Pass or fail.** Enter marks and print the grade. You learn conditions.",
          "**Guess the number.** The program says higher or lower until you get it. You learn loops that end when something happens.",
          "**Multiplication table.** Print any table neatly. You learn to repeat with a counter.",
          "**Phone book.** Save names and numbers and search them. You learn lists, and why databases exist.",
        ],
      },
      { type: "h2", text: "Can school students learn coding?" },
      {
        type: "p",
        text: "Yes, once they type comfortably and can manage files. The CBSE Class 11 and 12 Computer Science syllabus uses Python, so an early start helps there. For other boards, check the language in the school's own syllabus before choosing. CODE teaches skills, not school tuition, so tell us if exam preparation is the main goal.",
      },
      { type: "h2", text: "Class or free videos?" },
      {
        type: "p",
        text: "Free videos explain ideas well. What they cannot do is look at your screen when a program will not run. Beginners usually give up at an error message, not at a concept. If you can work through errors on your own, videos may be enough. If you have already started and stopped twice, a class with a trainer in the room is the better use of your time.",
      },
      { type: "h2", text: "Which CODE course teaches programming?" },
      {
        type: "ul",
        items: [
          `${c("ADCA", "ADCA")} (${d("ADCA")}): C or Python fundamentals, SQL and databases, HTML and CSS, with a final project.`,
          `${c("Web Design Basic", "Web Design — Basic")} (${d("Web Design Basic")}): HTML, CSS and a first look at JavaScript, ending with a published site.`,
          `${c("Web Design Advanced", "Web Design — Advanced")} (${d("Web Design Advanced")}): modern JavaScript, a front-end framework and WordPress.`,
          `${c("DCA", "DCA")} (${d("DCA")}): an introduction to programming logic only. Choose it for office skills, not to become a programmer.`,
        ],
      },
      { type: "h2", text: "Where the classes are" },
      { type: "p", text: WHERE },
      {
        type: "faq",
        items: [
          { q: "Is there a Python course near Siliguri?", a: "CODE in Bagdogra, about 10 km from Siliguri Junction, teaches C or Python fundamentals as a module of ADCA. There is no separate Python-only course on the list today." },
          { q: "Is coding hard for a beginner?", a: "The first two weeks feel slow because every small mistake stops the program. That is normal. With regular practice at a computer, simple programs become routine; you need patience more than advanced maths." },
          { q: "Do I need to be good at maths to learn coding?", a: "School arithmetic is enough for websites, automation and most beginner programs. Higher maths matters later for graphics, machine learning and some engineering work." },
          { q: "Which language is best for getting web work?", a: "JavaScript, together with HTML and CSS, because every website uses it. Add WordPress if you want to build sites for small businesses." },
        ],
      },
    ],
  },

  {
    slug: "graphic-design-course-siliguri-bagdogra",
    title: "Graphic design in Siliguri and Bagdogra: tools, sizes and where to start",
    seoTitle: "Graphic Design Course in Siliguri: Tools & Where to Start",
    metaDescription:
      "Canva, Photoshop, CorelDRAW or Illustrator? What each is for, the sizes to design in, and how far CODE's courses in Bagdogra cover graphic design.",
    description:
      "Which design tool does what, the sizes local print shops and social media need, and an honest account of how much graphic design is covered in the courses at CODE, Bagdogra.",
    tldr: ({ d }) =>
      `Start with Canva for social-media posts, Photoshop for editing photos, and CorelDRAW or Illustrator for logos and print. Learn layout, spacing and type before you learn effects. CODE in Bagdogra does not run a separate graphic design course: design basics are a module of ADCA (${d("ADCA")}), image editing is part of DCA (${d("DCA")}), Canva is part of Digital Marketing — Basics (${d("Digital Marketing Basics")}) and screen design is part of the Web Design courses.`,
    published: PUBLISHED,
    updated: PUBLISHED,
    courses: ["ADCA", "Digital Marketing Basics", "Web Design Advanced"],
    body: ({ d, c }) => [
      { type: "h2", text: "Which graphic design software should I learn?" },
      {
        type: "table",
        caption: "Common design tools and what each one is for",
        head: ["Tool", "Best for", "Works with", "Cost to start"],
        rows: [
          ["Canva", "Posts, posters, menus, simple videos", "Templates", "Free version"],
          ["Photoshop", "Editing photos, cut-outs, banners", "Pixels (raster)", "Paid subscription"],
          ["CorelDRAW", "Flex, visiting cards, invitations; common in Indian print shops", "Lines (vector)", "Paid"],
          ["Illustrator", "Logos, icons, illustration", "Lines (vector)", "Paid subscription"],
          ["Figma", "App and website screens", "Lines (vector)", "Free version"],
        ],
      },
      { type: "h2", text: "What is the difference between raster and vector?" },
      {
        type: "p",
        text: "A raster image, such as a photo, is made of pixels and turns blurry when enlarged. A vector drawing is made of lines and stays sharp at any size. That is why a logo should be a vector: the same file has to work on a visiting card and on a shop's flex board.",
      },
      { type: "h2", text: "What size should the design be?" },
      {
        type: "table",
        caption: "Starting sizes for common jobs",
        head: ["Job", "Size", "Note"],
        rows: [
          ["Instagram post (portrait)", "1080 × 1350 px", "Fills more of the phone screen than a square"],
          ["Instagram or WhatsApp story", "1080 × 1920 px", "Keep text away from the top and bottom edges"],
          ["A4 leaflet or notice", "210 × 297 mm at 300 dpi", "Same as 2480 × 3508 px"],
          ["Visiting card", "About 89 × 51 mm", "Ask the printer how much extra margin to leave"],
          ["Flex banner", "Ask the print shop", "Large prints need fewer dots per inch than paper"],
        ],
      },
      { type: "h2", text: "What to learn before effects" },
      {
        type: "ul",
        items: [
          "**Hierarchy.** One thing should be the biggest. On an offer poster that is the offer, not the shop's logo.",
          "**Spacing.** Crowded designs look cheap. Remove something before you shrink everything.",
          "**Type.** Two fonts are plenty. For Bengali or Hindi text, use a font made for that script and check the joined letters.",
          "**Contrast.** If you cannot read it on a phone in sunlight, change the colours.",
        ],
      },
      { type: "h2", text: "How much graphic design does CODE teach?" },
      {
        type: "ul",
        items: [
          `${c("ADCA", "ADCA")} (${d("ADCA")}): graphic design and multimedia basics as one module among several.`,
          `${c("DCA", "DCA")} (${d("DCA")}): basic image editing for documents and social media.`,
          `${c("Digital Marketing Basics", "Digital Marketing — Basics")} (${d("Digital Marketing Basics")}): Canva for posts, stories and ads.`,
          `${c("Web Design Advanced", "Web Design — Advanced")} (${d("Web Design Advanced")}): UI/UX basics and design tools for websites.`,
        ],
      },
      {
        type: "callout",
        text: "If you want to work full time in print, animation or VFX, you need a dedicated design course, and we will tell you so. If you want design as part of office, marketing or web work, the courses above cover it.",
      },
      { type: "h2", text: "Where the classes are" },
      { type: "p", text: WHERE },
      {
        type: "faq",
        items: [
          { q: "Does CODE have a graphic design course?", a: "Not a separate one. Graphic design basics are taught inside ADCA, image editing inside DCA, Canva inside Digital Marketing — Basics, and screen design inside Web Design — Advanced." },
          { q: "Is Canva enough to become a graphic designer?", a: "Canva is enough for social posts, menus and simple posters. For logos, packaging and print work you will also need a vector tool such as CorelDRAW or Illustrator and a photo editor such as Photoshop." },
          { q: "Do I need to know drawing?", a: "No. Most everyday design work is arranging text and photos clearly. Drawing helps with illustration and logo ideas." },
          { q: "Which should I learn first, Photoshop or CorelDRAW?", a: "Photoshop if you will mostly edit photos and make online banners. CorelDRAW if you want to work with printers on cards, invitations and flex." },
        ],
      },
    ],
  },

  {
    slug: "excel-skills-for-office-jobs",
    title: "Excel for office jobs: 12 functions, 5 practice tasks and how to test yourself",
    seoTitle: "Excel for Office Jobs: 12 Functions & Practice Tasks",
    metaDescription:
      "The 12 Excel functions office jobs use most, with plain examples, five practice tasks and a self-test. Taught in CCA and DCA at CODE, Bagdogra, near Siliguri.",
    description:
      "The Excel functions that office, data-entry and accounts work really uses, with examples from shops and schools, five tasks to practise and a self-test before an interview.",
    tldr: ({ d }) =>
      `For most office jobs you need about twelve Excel functions (SUM, AVERAGE, COUNT, COUNTIF, SUMIF, IF, VLOOKUP or XLOOKUP, ROUND, TRIM, TODAY, MAX and MIN) plus sorting, filtering, charts and a basic pivot table. The real test is speed and accuracy on a messy sheet, not knowing the names. At CODE in Bagdogra, everyday Excel is taught in CCA (${d("CCA")}) and advanced Excel in DCA (${d("DCA")}).`,
    published: PUBLISHED,
    updated: PUBLISHED,
    courses: ["DCA", "CCA"],
    body: ({ d, c }) => [
      { type: "h2", text: "Which Excel functions do office jobs use?" },
      {
        type: "table",
        caption: "Twelve functions with an everyday use",
        head: ["Function", "What it does", "Example"],
        rows: [
          ["SUM", "Adds a range", "=SUM(C2:C31) for a month's sales"],
          ["AVERAGE", "Finds the mean", "=AVERAGE(D2:D41) for class marks"],
          ["COUNT", "Counts cells with numbers", "=COUNT(C2:C31) for days with a sale"],
          ["COUNTIF", "Counts cells that match", "=COUNTIF(E2:E41,\"Absent\")"],
          ["SUMIF", "Adds cells that match", "=SUMIF(B2:B200,\"Matigara\",F2:F200) for one area's sales"],
          ["IF", "Chooses between two results", "=IF(D2>=30,\"Pass\",\"Fail\")"],
          ["VLOOKUP / XLOOKUP", "Finds a value in another list", "=XLOOKUP(A2,Items!A:A,Items!C:C) for a price"],
          ["ROUND", "Rounds a number", "=ROUND(F2,0) for a bill total"],
          ["TRIM", "Removes extra spaces", "=TRIM(B2) to clean typed names"],
          ["TODAY", "Gives today's date", "=TODAY()-C2 for days a payment is late"],
          ["MAX", "Finds the largest value", "=MAX(D2:D41) for the top mark"],
          ["MIN", "Finds the smallest value", "=MIN(G2:G60) for the lowest stock"],
        ],
      },
      {
        type: "p",
        text: "XLOOKUP is available in Excel 2021 and later and in Microsoft 365. Many offices still use older versions, so learn VLOOKUP too. In VLOOKUP, type FALSE as the last part so it returns only an exact match.",
      },
      { type: "h2", text: "Five tasks to practise" },
      {
        type: "ol",
        items: [
          "**Attendance sheet.** Thirty names, one month, with present and absent days counted by formula.",
          "**Shop sales register.** Date, item, quantity, rate and total for fifty sales, then sales per item with SUMIF.",
          "**Marks sheet.** Five subjects, total, percentage, grade with IF, and the class sorted by rank.",
          "**Clean a bad list.** Take names with extra spaces and repeated rows; fix them with TRIM and Remove Duplicates.",
          "**One-page report.** A pivot table and one chart from the sales register, set to print on a single A4 page.",
        ],
      },
      { type: "h2", text: "What is a pivot table, in one sentence?" },
      {
        type: "p",
        text: "A pivot table summarises a long list without any formula: you drag one column to the rows, another to the values, and Excel shows, for example, total sales for each item or each month.",
      },
      { type: "h2", text: "Test yourself before an interview" },
      {
        type: "ul",
        items: [
          "Can you enter fifty rows with no more than one or two mistakes?",
          "Can you freeze the heading row, sort by two columns and filter one of them?",
          "If you copy a formula down and the answers go wrong, do you know where to put the $ sign?",
          "Can you explain what your sheet shows in two sentences?",
        ],
      },
      { type: "h2", text: "Where to learn it" },
      {
        type: "p",
        text: `${c("CCA", "CCA")} (${d("CCA")}) starts Excel from the first cell: tables, formulas and simple accounts. ${c("DCA", "DCA")} (${d("DCA")}) goes on to charts, data tools and lookups, and adds accounting basics. ${WHERE}`,
      },
      {
        type: "faq",
        items: [
          { q: "Is there an Excel course near Siliguri?", a: "CODE in Bagdogra, about 10 km from Siliguri Junction, teaches Excel inside CCA (everyday level) and DCA (advanced level). There is no Excel-only course on the list; ask if you need just that." },
          { q: "How much Excel is needed for a data-entry job?", a: "Fast, accurate typing into a sheet, basic formulas, sorting, filtering and removing duplicates. Lookups and pivot tables are a plus." },
          { q: "What is the difference between VLOOKUP and XLOOKUP?", a: "Both find a value in another list. VLOOKUP only looks to the right of the search column and needs a column number. XLOOKUP can look in any direction and is easier to read, but it is missing from older versions of Excel." },
          { q: "Can I practise Excel on a phone or for free?", a: "Yes. Google Sheets and Excel for the web are free with an account and use nearly the same functions. Practise typing and shortcuts on a real keyboard, though, because that is what a test measures." },
        ],
      },
    ],
  },

  {
    slug: "what-a-digital-marketing-course-teaches",
    title: "What does a digital marketing course teach? Syllabus, duration and questions to ask",
    seoTitle: "Digital Marketing Course: Syllabus & What to Ask First",
    metaDescription:
      "What a digital marketing course covers, how to tell each channel is working, short versus long courses, and seven questions to ask any institute in Siliguri.",
    description:
      "A plain guide to digital marketing courses for students and business owners around Siliguri: what is taught, how results are measured, how long it takes and what to ask before paying.",
    tldr: ({ d }) =>
      `A digital marketing course should teach you to choose a customer, make content, run ads, get found on Google, handle enquiries and measure results. A short course gives you working basics; a long one adds depth in SEO, paid ads and analytics. Digital Marketing — Basics at CODE, Bagdogra takes ${d("Digital Marketing Basics")} and covers Instagram, Facebook, Meta Ads, Google Business Profile, local SEO basics, Canva and WhatsApp.`,
    published: PUBLISHED,
    updated: PUBLISHED,
    courses: ["Digital Marketing Basics", "Ecommerce Expert (Job Ready)"],
    body: ({ d, c }) => [
      { type: "h2", text: "What is in a digital marketing syllabus?" },
      {
        type: "table",
        caption: "Main channels, and how you know each one is working",
        head: ["Channel", "What you learn to do", "Number to watch"],
        rows: [
          ["Google Business Profile", "Complete the listing, add photos, collect and answer reviews", "Calls and direction requests"],
          ["Instagram and Facebook", "Plan posts and reels, reply to comments and messages", "Messages from real customers, not likes"],
          ["Meta Ads", "Pick a goal and audience, make the ad, set a budget", "Cost per enquiry"],
          ["Search (SEO)", "Write pages that answer what people search for", "Clicks from Google Search Console"],
          ["Google Ads", "Bid on searches from people ready to buy", "Cost per sale or enquiry"],
          ["WhatsApp and email", "Follow up without annoying people", "Replies and repeat orders"],
          ["Analytics", "See which channel brought the customer", "Enquiries by source"],
        ],
      },
      { type: "h2", text: "Short course or long course?" },
      {
        type: "table",
        caption: "Which length suits you",
        head: ["Your situation", "Better choice", "Why"],
        rows: [
          ["You own a shop or service", "Short", "You need four or five channels done well, for one business"],
          ["You want to try the field", "Short", "Find out whether you like it before spending more"],
          ["You want an agency job", "Long, or short plus real projects", "Employers ask what you have run, not what you have watched"],
          ["You sell products online", "Ecommerce with marketing", "Ads only pay when the store, stock and delivery work too"],
        ],
      },
      {
        type: "p",
        text: `At CODE the short option is ${c("Digital Marketing Basics", "Digital Marketing — Basics")} (${d("Digital Marketing Basics")}). The longer option for sellers is ${c("Ecommerce Expert (Job Ready)", "Ecommerce Expert — Job Ready")} (${d("Ecommerce Expert (Job Ready)")}), which adds Google ads, product-page SEO, reporting and live projects.`,
      },
      { type: "h2", text: "Seven questions to ask any institute before you pay" },
      {
        type: "ol",
        items: [
          "Will I work on a real page or ad account, or only watch the trainer's screen?",
          "Is the money for practice ads included, or do I pay it separately?",
          "Who owns the pages and ad accounts we create? It should be you.",
          "Which tools are taught, and which of them need a paid subscription later?",
          "How many students are in the batch I would join?",
          "Is 'placement support' a written promise, or help with a CV? Ask to see it in writing.",
          "Which certificates come from the institute, and which are free ones from Google or Meta that anyone can take?",
        ],
      },
      { type: "h2", text: "What can you practise free, today?" },
      {
        type: "ul",
        items: [
          "Search for a shop you know on Google Maps and list what its profile is missing.",
          "Look up any business in the Meta Ad Library and see the ads it is running now.",
          "Take a free course on Google Skillshop.",
          "Write three captions for the same photo and ask five people which one they would tap.",
        ],
      },
      { type: "h2", text: "Where the classes are" },
      { type: "p", text: WHERE },
      {
        type: "faq",
        items: [
          { q: "How long does a digital marketing course take?", a: "Short courses usually run for a few months and longer programmes for six months or more. Digital Marketing — Basics at CODE, Bagdogra is two months." },
          { q: "Who can join a digital marketing course?", a: "Anyone who can use a phone and a browser: students after Class 12, graduates, home-makers and business owners. No coding or design background is needed." },
          { q: "What is the fee for a digital marketing course in Siliguri?", a: "Fees vary widely with length and with whether ad practice is included. CODE quotes its current fee at the desk or on WhatsApp, with a full-payment option and a monthly plan." },
          { q: "Can I do digital marketing for my shop without an agency?", a: "Yes. A complete Google Business Profile, regular posts, quick WhatsApp replies and a small, well-aimed ad are within reach of one trained person in the shop." },
        ],
      },
    ],
  },

  {
    slug: "how-to-write-chatgpt-prompts",
    title: "How to write a good ChatGPT prompt: a simple formula and 6 examples",
    seoTitle: "How to Write ChatGPT Prompts: Formula & 6 Examples",
    metaDescription:
      "A four-part formula for ChatGPT and Gemini prompts, six ready examples for students, teachers, shops and offices, and how to check the answer before you use it.",
    description:
      "The four parts of a useful prompt for ChatGPT or Gemini, six examples you can copy for study, teaching, a shop or an office, and a checklist for checking the answer.",
    tldr: ({ d }) =>
      `A good prompt has four parts: role (who the AI should act as), context (the facts it cannot guess), task (one clear job) and format (how the answer should look). Then check the result, because AI can be confidently wrong. AI Prompt Engineering at CODE, Bagdogra teaches this in person over ${d("A.I. Prompt Engineering")}, with no coding.`,
    published: PUBLISHED,
    updated: PUBLISHED,
    courses: ["A.I. Prompt Engineering"],
    body: ({ d, c }) => [
      { type: "h2", text: "What are the four parts of a good prompt?" },
      {
        type: "table",
        caption: "Role, context, task, format",
        head: ["Part", "Question it answers", "Example"],
        rows: [
          ["Role", "Who should the AI act as?", "You are a patient Class 10 science teacher."],
          ["Context", "What does it need to know?", "My student reads Bengali at home and finds English definitions hard."],
          ["Task", "What is the one job?", "Explain photosynthesis."],
          ["Format", "What should the answer look like?", "Five short sentences, then three questions with answers."],
        ],
      },
      {
        type: "p",
        text: "Compare that with typing only \"explain photosynthesis\". The short prompt gets a textbook paragraph. The four-part prompt gets something you can use in class.",
      },
      { type: "h2", text: "Six prompts you can copy" },
      {
        type: "ul",
        items: [
          "**Student, revision.** \"Act as my examiner for Class 12 history. Ask me one question at a time on the chapter I paste below. Wait for my answer, mark it out of 5 and tell me what I missed.\"",
          "**Teacher, worksheet.** \"Make a one-page worksheet on fractions for Class 6. Ten questions, easy to hard, using money and food as examples. Put the answers at the end.\"",
          "**Shop, product description.** \"Write a 60-word description for a cotton kurti, sizes M to XXL, hand wash. The buyer is on Meesho. Mention fabric and fit. Do not invent any feature I have not listed.\"",
          "**Office, email.** \"Rewrite this as a polite two-paragraph email to a supplier whose delivery is a week late. Keep the order number and ask for a new date.\"",
          "**Job seeker, interview.** \"I am applying for a data-entry post. Ask me eight likely questions, one at a time, and suggest a better answer after each reply.\"",
          "**Business owner, reviews.** \"Draft a reply to this customer review. Thank them, answer the complaint about waiting time honestly and invite them back. Under 50 words.\"",
        ],
      },
      { type: "h2", text: "What to do when the answer is poor" },
      {
        type: "ol",
        items: [
          "Say what is wrong: \"too long\", \"too formal\", \"the second point is not true\".",
          "Give an example of the style you want.",
          "Ask what it needs: \"What information from me would make this better?\"",
          "Split a big job into steps and do them one at a time.",
        ],
      },
      { type: "h2", text: "How do I check an AI answer?" },
      {
        type: "ul",
        items: [
          "Check names, dates, prices, laws and exam dates against an official source.",
          "Open any link it gives. Some links do not exist.",
          "Never paste Aadhaar numbers, passwords, bank details or a customer's private information.",
          "If your school or employer has a rule about AI, follow it and say when you used it.",
        ],
      },
      { type: "h2", text: "Learn it in person" },
      {
        type: "p",
        text: `${c("A.I. Prompt Engineering", "AI Prompt Engineering")} (${d("A.I. Prompt Engineering")}) covers writing, research, study and office work, images and presentations, repeat tasks and safe use. ${WHERE}`,
      },
      {
        type: "faq",
        items: [
          { q: "Can I use ChatGPT in Bengali or Hindi?", a: "Yes. ChatGPT and Gemini both understand Bengali and Hindi and can reply in them. Read the result carefully, because grammar and technical words can be less natural than in English." },
          { q: "Is ChatGPT free?", a: "ChatGPT and Gemini both have free versions with limits, which are enough for learning and everyday tasks. Paid plans add higher limits and extra features." },
          { q: "What is prompt engineering in simple words?", a: "It is the skill of asking an AI tool clearly enough to get a useful, reliable answer, and then checking and improving that answer. It does not need programming." },
          { q: "Is it cheating to use AI for homework?", a: "It depends on your school's rule. Using it to explain a topic or quiz you is study; copying its answer as your own work is not. Ask your teacher if you are unsure." },
        ],
      },
    ],
  },
];
