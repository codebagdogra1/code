// The second half of each course page: the short search description, who should
// take the course and who should pick another, what a student does at the
// computer in each module, and the questions people ask from the Siliguri side.
//
// `practice` follows the module list in course-content.ts and only describes
// the obvious task behind each module name. If the desk teaches something
// differently, change it here. No fees, salaries, placements or competitor names.

import type { FaqItem } from "./course-content";

export type CourseDepth = {
  /** Search-result description, at most 160 characters. */
  metaDescription: string;
  /** Take this course if… */
  goodFit: string[];
  /** Pick something else if… (may use [label](/path) links). */
  poorFit: string[];
  /** [module, what you do at the computer] */
  practice: [string, string][];
  /** Added after the questions in COURSE_ANSWERS. */
  moreFaq: FaqItem[];
};

export const COURSE_DEPTH: Record<string, CourseDepth> = {
  CCA: {
    metaDescription:
      "Basic computer course in Bagdogra, Siliguri: Windows, typing, Word, Excel, PowerPoint and internet from zero. Small batches, monthly fee plan, certificate.",
    goodFit: [
      "You have never used a computer properly, or you only use a phone.",
      "You need Word, Excel or PowerPoint for school, college or a first office job.",
      "You want to fill online forms, send email and use government portals without asking someone else.",
    ],
    poorFit: [
      "You already type, use Excel formulas and send email with ease: go straight to [DCA](/courses/dca).",
      "You want to build websites and are already comfortable on a computer: see [Web Design — Basic](/courses/web-design-basic).",
    ],
    practice: [
      ["Computer fundamentals and Windows", "Create, name, move and find files and folders; install and close programs"],
      ["Typing", "Type with all fingers and stop looking at the keys"],
      ["MS Word", "Write a letter, a résumé and a short report, then save them as PDF"],
      ["MS Excel", "Make a marks sheet or a monthly expense sheet that adds itself up"],
      ["MS PowerPoint", "Build a short presentation and show it"],
      ["Internet and safety", "Send an email with an attachment, fill an online form, spot a fake link"],
    ],
    moreFaq: [
      {
        q: "Is there a basic computer course near Siliguri with a certificate?",
        a: "Yes. CODE teaches CCA in person on Lokenath Nagar Road, Bagdogra, about 10 km from Siliguri Junction and 5 km from Matigara. You receive a CODE certificate after completing the course and its assessment.",
      },
      {
        q: "Do I need my own computer or laptop for CCA?",
        a: "Not for the classes: you work at a computer in the CODE lab. If you have one at home, practising there between classes helps your typing the most.",
      },
      {
        q: "Should I take CCA or DCA first?",
        a: "Take CCA if you are new to computers. Take DCA if you already type, manage files and use basic Word and Excel, because DCA starts from there and adds advanced Office, accounting basics and programming logic.",
      },
    ],
  },
  DCA: {
    metaDescription:
      "DCA course in Bagdogra, near Siliguri: advanced MS Office, accounting basics, internet tools and programming logic. Syllabus, eligibility and monthly fee plan.",
    goodFit: [
      "You want office, clerical, data-entry or computer-operator work.",
      "You have finished Class 10 or 12 and want a diploma alongside your studies.",
      "You run or help in a shop or office and handle its letters, sheets and bills.",
    ],
    poorFit: [
      "You have never used a computer: [CCA](/courses/cca) first will make DCA far easier.",
      "You want programming, SQL and web basics as well: [ADCA](/courses/adca) includes the office modules and adds those.",
    ],
    practice: [
      ["Advanced MS Office", "Mail-merge fifty letters, build an Excel report with formulas and a chart, keep records in Access"],
      ["Computerised accounting", "Enter vouchers, make an invoice and read a ledger"],
      ["Internet, email and cloud", "Share a document, work on it together and send it professionally"],
      ["Programming logic", "Break a task into steps, conditions and loops"],
      ["Basic graphics", "Crop and resize photos and lay out a simple notice"],
      ["Project and assessment", "Combine the tools above in one piece of work you can show"],
    ],
    moreFaq: [
      {
        q: "Where can I do a DCA course near Siliguri?",
        a: "CODE teaches DCA in person on Lokenath Nagar Road, Bagdogra, about 10 km from Siliguri Junction, 5 km from Matigara and 12 km from Naxalbari. Batches run Monday to Saturday between 11 AM and 9 PM.",
      },
      {
        q: "Is Tally included in DCA?",
        a: "DCA teaches computerised accounting fundamentals: vouchers, ledgers, invoices and reports. Those skills carry over to Tally. Ask at the desk which accounting package the current batch practises on.",
      },
      {
        q: "Is the DCA certificate from CODE a government certificate?",
        a: "No. It is a certificate from CODE, a private training centre, issued after the course and assessment. If a recruitment notice names a specific certificate such as NIELIT CCC, you need that certificate as well.",
      },
    ],
  },
  ADCA: {
    metaDescription:
      "ADCA course in Bagdogra, near Siliguri: MS Office, accounting, C or Python, SQL, HTML/CSS, graphics and hardware basics, with a final project and viva.",
    goodFit: [
      "You want one programme that covers office work, programming, data and the web.",
      "You are in college and want a technical skill beside a BA, BCom or BSc.",
      "You like knowing how things work and may move on to web design or support work.",
    ],
    poorFit: [
      "You need an office qualification soon: [DCA](/courses/dca) is shorter.",
      "You only want to build websites: [Web Design — Basic](/courses/web-design-basic) goes deeper into that one skill.",
    ],
    practice: [
      ["Office automation and accounting", "The DCA office and accounting work, at a faster pace"],
      ["Programming fundamentals (C / Python)", "Write, run and fix small programs: a bill total, a grade calculator, a number game"],
      ["Databases and SQL", "Create tables, then ask them questions with SELECT, WHERE and ORDER BY"],
      ["HTML and CSS", "Build a simple page with headings, images, links and a layout"],
      ["Graphics and multimedia", "Edit images and prepare a design for print and for a screen"],
      ["Operating systems, networking and hardware", "Install software, name the parts of a PC and trace a common fault"],
      ["Final project and viva", "Build something of your own and explain how it works"],
    ],
    moreFaq: [
      {
        q: "Where can I learn Python or C near Siliguri?",
        a: "Programming fundamentals in C or Python are a module of ADCA at CODE, Bagdogra, about 10 km from Siliguri Junction. Classes are in person, at a computer, and explained in Bengali, Hindi or English.",
      },
      {
        q: "Is ADCA equal to a BCA degree?",
        a: "No. BCA is a three-year university degree. ADCA is an institute diploma that teaches practical basics in less time. Many students take ADCA alongside a degree in another subject.",
      },
      {
        q: "Can a commerce or arts student join ADCA?",
        a: "Yes. Any stream can join after Class 10 or 12. Programming is taught from the first line, and the maths needed is ordinary school arithmetic.",
      },
    ],
  },
  "Web Design Basic": {
    metaDescription:
      "Web design course in Bagdogra, near Siliguri. Learn HTML, CSS and JavaScript basics from zero and publish your own responsive website. Monthly fee plan.",
    goodFit: [
      "You want a skill you can show: a real website at a real address.",
      "You are thinking about freelancing or a junior developer job and need a first step.",
      "You own a business and want to understand and update your own site.",
    ],
    poorFit: [
      "You are not yet comfortable with files, folders and typing: start with [CCA](/courses/cca).",
      "You mainly want to sell products online: the [ecommerce course](/courses/ecommerce-expert-industry-level) uses ready-made store software instead of code.",
    ],
    practice: [
      ["How the web works", "Follow what happens between typing an address and seeing a page"],
      ["HTML", "Mark up a page with headings, lists, images, links and a form"],
      ["CSS", "Set colours, type and spacing, then make the layout fit a phone and a laptop"],
      ["JavaScript basics", "Open a menu, check a form and react to a click"],
      ["Design principles", "Fix a crowded page using alignment, spacing and contrast"],
      ["Publishing", "Connect a domain and hosting and put your portfolio online"],
    ],
    moreFaq: [
      {
        q: "Is there a web design course near Siliguri for beginners?",
        a: "Yes. Web Design — Basic at CODE starts from zero and is taught in person on Lokenath Nagar Road, Bagdogra, about 10 km from Siliguri Junction. You work at a computer in the lab with the trainer in the room.",
      },
      {
        q: "What is the difference between web design and web development?",
        a: "Web design is what a visitor sees and uses: layout, text, colour and page behaviour, built with HTML, CSS and some JavaScript. Web development also covers the programming behind the page, such as logins, databases and payments. Design is the usual starting point.",
      },
      {
        q: "Should I learn HTML and CSS or go straight to WordPress?",
        a: "Learn HTML and CSS first. WordPress is quicker for a simple site, but when a theme does not do what a client wants, HTML and CSS are how you fix it. CODE teaches WordPress in Web Design — Advanced.",
      },
    ],
  },
  "Web Design Advanced": {
    metaDescription:
      "Advanced web design course in Bagdogra, near Siliguri: modern JavaScript, a front-end framework, WordPress, UI/UX and a client project from brief to launch.",
    goodFit: [
      "You can already build a page in HTML and CSS and want to be paid for it.",
      "You want to work with JavaScript, a framework and WordPress.",
      "You need finished projects to show clients or employers.",
    ],
    poorFit: [
      "You have not written HTML and CSS yet: take [Web Design — Basic](/courses/web-design-basic) first.",
      "You want databases and general programming too: look at [ADCA](/courses/adca).",
    ],
    practice: [
      ["Modern JavaScript and the DOM", "Build a working to-do list or price calculator without a library"],
      ["Front-end framework", "Split a page into reusable components and pass data between them"],
      ["WordPress", "Set up a theme, plugins and a contact form a client can edit"],
      ["UI/UX and design tools", "Sketch a screen, test it on a classmate and improve it"],
      ["Performance, SEO and accessibility", "Measure a page, make it load faster and make it usable by keyboard"],
      ["Client project", "Take a brief, agree the pages, build, get feedback and launch"],
    ],
    moreFaq: [
      {
        q: "Where can I learn WordPress and JavaScript near Siliguri?",
        a: "Both are modules of Web Design — Advanced at CODE on Lokenath Nagar Road, Bagdogra, about 10 km from Siliguri Junction. The course is taught in person in a small batch.",
      },
      {
        q: "How do I know if I am ready for the advanced course?",
        a: "You are ready if you can build a two-column page in HTML and CSS that also works on a phone, without copying it. If that is hard, start with Web Design — Basic.",
      },
    ],
  },
  "Ecommerce Expert (Industry Level)": {
    metaDescription:
      "Ecommerce course in Bagdogra, near Siliguri: set up a Shopify store and sell on Amazon, Flipkart and Meesho. Listings, orders and stock. Monthly fee plan.",
    goodFit: [
      "You have a shop and want orders from outside your street.",
      "You want to run an online store as a job or a side business.",
      "You prefer working with ready-made tools to writing code.",
    ],
    poorFit: [
      "You want ads, SEO and live client work too: choose [Job Ready](/courses/ecommerce-expert-job-ready).",
      "You need customers for a local service, not online orders: [Digital Marketing — Basics](/courses/digital-marketing-basics) fits better.",
    ],
    practice: [
      ["Ecommerce fundamentals", "Work out the real margin on a product after commission, packing and delivery"],
      ["Shopify store setup", "Add a theme, products, payment and shipping settings and place a test order"],
      ["Marketplace selling", "Prepare the same product for Amazon, Flipkart and Meesho and compare the rules"],
      ["Photography and listings", "Shoot a product with a phone, clean the photo and write a title buyers search for"],
      ["Orders, inventory and customers", "Move an order from paid to packed to delivered, and handle a return"],
      ["Marketing and analytics", "Read a store's basic numbers and pick one thing to fix"],
    ],
    moreFaq: [
      {
        q: "Is there an Amazon and Flipkart selling course near Siliguri?",
        a: "Yes. Ecommerce Expert at CODE, Bagdogra covers selling on Amazon, Flipkart and Meesho along with your own Shopify store. The centre is about 10 km from Siliguri Junction.",
      },
      {
        q: "Should I sell on a marketplace or open my own store?",
        a: "Start on a marketplace if you need buyers now; it already has them, but charges commission and owns the customer. Open your own store when you have repeat buyers or a brand to build. Many sellers use both, and the course teaches both.",
      },
    ],
  },
  "Ecommerce Expert (Job Ready)": {
    metaDescription:
      "Job-ready ecommerce course in Bagdogra, near Siliguri: stores and marketplaces plus Meta and Google ads, SEO, reporting, live projects and interview practice.",
    goodFit: [
      "You are aiming for ecommerce executive, store manager or agency work.",
      "You want to run both the store and its advertising.",
      "You want live projects to talk about in an interview.",
    ],
    poorFit: [
      "You only need to open and run your own store: [Industry Level](/courses/ecommerce-expert-industry-level) is shorter.",
      "You want marketing without the store side: see [Digital Marketing — Basics](/courses/digital-marketing-basics).",
    ],
    practice: [
      ["Industry Level modules", "Everything needed to set up and run a store and marketplace listings"],
      ["Meta and Google ads", "Plan a campaign for one product, set a budget and read the result"],
      ["SEO and product content", "Rewrite a product page so it answers what buyers search for"],
      ["Email, WhatsApp and retention", "Write the messages a customer gets after buying"],
      ["Reporting and profitability", "Put sales, ad spend and returns in one sheet and find the profit"],
      ["Live projects and interviews", "Work on a real store and practise explaining what you did"],
    ],
    moreFaq: [
      {
        q: "Does Job Ready mean a guaranteed job?",
        a: "No. CODE does not promise placements. The name means the course includes live projects and interview practice, so you can show an employer work you have done.",
      },
      {
        q: "Do I need to finish Industry Level before Job Ready?",
        a: "No. Job Ready includes everything in Industry Level, so you can join it directly. Choose Industry Level if store setup and operations are all you need.",
      },
    ],
  },
  "Digital Marketing Basics": {
    metaDescription:
      "Digital marketing course in Bagdogra, near Siliguri: Instagram, Facebook, Meta Ads, Google Business Profile, local SEO, Canva and WhatsApp. Monthly fee plan.",
    goodFit: [
      "You own a shop, coaching class, salon, hotel or service and need enquiries.",
      "You want to handle social media or ads for a local business.",
      "You want to try marketing before committing to a long course.",
    ],
    poorFit: [
      "You want to sell products online and manage orders: take the [ecommerce course](/courses/ecommerce-expert-industry-level).",
      "You are looking for a year-long marketing degree or an agency specialisation; this is a short, practical start.",
    ],
    practice: [
      ["Strategy basics", "Write down who the customer is, what they need and where they look"],
      ["Instagram and Facebook", "Set up a business page and plan two weeks of posts"],
      ["Meta Ads", "Choose a goal and an audience, make the ad and read its results"],
      ["Google Business Profile and local SEO", "Complete a listing, choose categories, add photos and reply to a review"],
      ["Canva", "Design a post, a story and an offer poster in one style"],
      ["WhatsApp and leads", "Set up a business profile and quick replies, and follow up an enquiry"],
    ],
    moreFaq: [
      {
        q: "Is there a digital marketing course near Siliguri taught in person?",
        a: "Yes. Digital Marketing — Basics at CODE is taught in person on Lokenath Nagar Road, Bagdogra, about 10 km from Siliguri Junction, Monday to Saturday between 11 AM and 9 PM.",
      },
      {
        q: "Does the course cover SEO?",
        a: "It covers local SEO basics: getting a business found on Google Search and Maps through its Business Profile, reviews and clear page content. SEO for product pages is taught in Ecommerce Expert — Job Ready.",
      },
      {
        q: "Can I learn digital marketing without a technical background?",
        a: "Yes. There is no coding. If you can use a phone, a browser and basic typing, you can follow the course.",
      },
    ],
  },
  "A.I. Prompt Engineering": {
    metaDescription:
      "AI course in Bagdogra, near Siliguri: use ChatGPT, Gemini and image tools for study, office work and business. No coding needed. Monthly fee plan available.",
    goodFit: [
      "You write a lot: notes, lesson plans, emails, product descriptions, reports.",
      "You have tried ChatGPT and the answers were too general to use.",
      "You want AI to save time at work but need to know when not to trust it.",
    ],
    poorFit: [
      "You want to build AI models or apps; that needs programming first, so begin with [ADCA](/courses/adca).",
      "You are new to computers: [CCA](/courses/cca) comes first.",
    ],
    practice: [
      ["How AI assistants work", "Find a confident wrong answer and see why it happened"],
      ["Prompt structure", "Improve one weak prompt by adding role, context, task and format"],
      ["Writing, research, study and office", "Turn rough notes into a letter, a summary and a study plan"],
      ["Images, presentations and design", "Create an image and a slide outline from a written brief"],
      ["Automating repetitive tasks", "Save a prompt you can reuse every week"],
      ["Responsible use", "Check facts, remove private details and be open about using AI"],
    ],
    moreFaq: [
      {
        q: "Is there an AI or ChatGPT course near Siliguri?",
        a: "Yes. AI Prompt Engineering at CODE is an in-person course in Bagdogra, about 10 km from Siliguri Junction. It teaches practical use of ChatGPT, Gemini and AI image tools, with no coding.",
      },
      {
        q: "Can I write prompts in Bengali or Hindi?",
        a: "Yes. ChatGPT and Gemini both understand Bengali and Hindi. Results are often fuller in English, so a useful habit is to think in your own language and ask for the final answer in the language you need.",
      },
    ],
  },
};
