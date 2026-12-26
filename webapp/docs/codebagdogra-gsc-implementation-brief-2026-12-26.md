# CODE Bagdogra: search action plan (SEO, local, AEO, GEO)

**Date:** 26 December 2026 · **Site:** https://codebagdogra.netlify.app
**Data:** Google Search Console, 13 Oct to 24 Dec 2026 (73 days, all the data this property has), live Google results, and a 10-page site check.
**Goal assumed:** more enquiries and admissions from Bagdogra and the Siliguri side. National traffic only counts if it helps that.

## 1. What is happening

**The website is not the main problem. Local visibility is.** The pages are well built. What holds CODE back is that key pages are not indexed, the Google Business Profile is not finished, reviews have stopped, and most search traffic is not local.

| Finding | Evidence |
|---|---|
| Traffic is falling | 4,927 impressions in the week to 26 Nov, 2,096 in the week to 24 Dec (-57%). Average position moved less: 7.0 to 8.0. |
| Clicks are very low | 70 clicks from 28,302 impressions (0.2%). Last 7 days: 3 clicks. |
| One page takes nearly everything | `/guides/dca-course-details` has 22,203 impressions, about 78% of the total, and 40 clicks. |
| That traffic is national, not local | Its searches are Hindi or Hinglish questions such as "dca computer course kitne month ka hota hai". |
| Local searches barely register | 79 local queries, 236 impressions, 1 click: 2% of the impressions Google shows by query. |
| Nine pages are not indexed | They include Siliguri, CCA, AI Prompt Engineering and Contact. Google knew about them but had never crawled them (report dated 21 Dec). |
| Reviews have stopped | 43 on 14 Oct, 43 today. IIMT, the nearest strong rival, has 518. |
| Google's AI quotes the wrong fee | AI Mode gives CODE's DCA fee as "₹999 – ₹4,499", citing social posts. The site says fees are not published. |

**Why the fall?** The data does not prove a cause. The DCA guide makes up about four-fifths of impressions, so any change in how Google shows that one page moves the whole graph. There is no manual action and no security issue. Compared over 28 days, impressions are flat (13,139 to 13,252) and clicks fell from 35 to 25. This is an unstable, single-page audience, not a penalty.

### Where CODE ranks today

Checked 26 Dec in a signed-in desktop browser. Google used Bagdogra as the location, or Siliguri where the search named it. Results vary by phone and place, so treat these as a baseline.

| Search | Map results | Website results |
|---|---|---|
| computer centre in bagdogra | 3rd (IOTech 1st, Skylark 2nd) | 3rd, after two Justdial pages |
| best computer centre in bagdogra | 3rd (IIMT 1st, IOTech 2nd) | 3rd |
| computer course near me | 2nd (IOTech 1st) | 3rd |
| computer course fees in bagdogra | 3rd (IIMT 1st) | **1st and 2nd** |
| digital marketing course in bagdogra | **1st** | Named first in the AI Overview |
| computer institute in siliguri | Not in the top 3 | Not on page 1 |
| dca course in siliguri | Not in the top 3 | Not on page 1 |

CODE already has a foothold in Bagdogra. Siliguri is much harder: the leaders there have 213 to 1,400 reviews and are physically closer to the searcher.

## 2. Your tasks (no code), in order

### Do today

**1. Request indexing for the missing pages.** Search Console → paste the URL in the top bar → *Request indexing*. In this order:

1. `/courses/cca`
2. `/areas/siliguri`
3. `/contact` (it now shows in a Google `site:` search, so it may already be fixed)
4. `/courses/ai-prompt-engineering`
5. `/guides/computer-courses-for-office-and-data-entry-jobs`
6. `/areas/shibmandir`, `/areas/medical`, `/areas/gossaipur`, `/areas/kestopur`
7. `/` (Google still shows the old homepage title)

*Done when:* each page says "URL is on Google".

**2. Change the main Google Business Profile category** from *Software Training Institute* to **Computer Training School**, and keep the old one as a secondary category. `GBP-KIT.md` already recommends this. IOTech uses it and ranks 1st in two of the searches above with only 30 reviews. That is a good reason to test it, not proof. Note the date, change nothing else that day, and compare after 3 to 4 weeks.

**3. Remove or correct old claims.** AI answers are repeating them.

| Where | Problem | Fix |
|---|---|---|
| Instagram and Facebook | Expired offers (₹999, 50% off until 31 October) are being read as current fees | Delete, or edit to say "Offer ended" |
| magicpin | Says "Govt-registered", "Placement support" and "#1" | Remove. The website says the certificate is not a government one and that placements are not promised |
| Justdial | Opens at 10 AM; the site and Google say 11 AM | Correct the hours |

### This week

**4. Decide on fees.** This is the biggest AEO and GEO opening. Google's "People also ask" for DCA includes "What are DCA course fees?", and Siliguri rivals publish theirs (₹4,999 and ₹9,000 for DCA on two sites). Because CODE publishes nothing, AI fills the gap from old posts.

- **Recommended:** publish the full fee and monthly plan for each course, with a "fees checked on" date.
- **Middle option:** publish "from ₹X per month".
- **Keep hidden:** then task 3 matters even more.

**5. Restart reviews.** Ask every student at a real milestone: module finished, project done, certificate given. Use the QR code and WhatsApp message in `GBP-KIT.md`. Reply to each one. Never offer a discount or gift for a review, and never write it for them. First target: 5 a month, every month.

**6. Finish the profile.** Add all nine courses as Services, 20 or more real photos, and one post a week. The last post was 12 September.

**7. Decide on your own domain before building more listings.** `netlify.app` is a shared address, and every listing and link you earn now points to it. The site is 10 weeks old with 15 external links, so moving is cheaper now than later. Expect some movement in rankings for a few weeks after the switch. If you will buy one, do it before tasks 8 and 9.

### This month

**8. Set up Bing.** CODE did not appear in the Bing results I read for "computer centre in bagdogra"; Skylark did. Import the site into Bing Webmaster Tools from Search Console, then create a Bing Places listing. Bing's index is also used by Copilot.

**9. Earn local links.** 12 of your 15 external links come from vibhora.com. Aim for 5 real local ones: a school where you run a free computer session, a local news page, a business association, a partner shop, a coaching centre.

**10. Mark `contact_click` as a key event in GA4**, so you can count enquiries instead of impressions.

## 3. Website tickets (for Claude Code)

**Rules:** do not change URLs, slugs or canonicals. Do not invent fees, names or dates; use `TODO(gautam)`. One ticket per commit. Read `webapp/AGENTS.md` first. Run `npm run typecheck`, `npm run lint` and `npm run build` in `webapp/`.

### T1. Link the main area pages from the footer (Done 26 Dec)
- **Why:** `/areas/siliguri` has never been crawled. In the sample, only another area page linked to it. Area pages stay off the homepage body and menu (owner decision); a footer link was the agreed fallback if they were still not indexed after 4 to 6 weeks. It has been 10.
- **Changed:** `webapp/src/components/site/SiteFooter.tsx` has an "Areas we serve" row: Siliguri, Matigara, Shibmandir, Medical, Gossaipur, Kestopur, Naxalbari and All areas.
- **After deploy:** request indexing for the five missing area pages (task 1).

### T2. Show fees (Critical, waits for task 4)
- **Why:** see task 4. `/guides/computer-course-fees-and-monthly-plans` already ranks 1st for the Bagdogra fees search but gives no number.
- **Where:** `src/lib/content.ts:65` (fees are withheld here), `src/lib/seo.ts:246` (Offer without a price), `src/lib/guides.ts:321`, `:576`, `:662`, and `src/app/(site)/courses/[slug]/page.tsx:126` and `:151`. The database already has `fullPrice` and `monthlyPrice`.
- **Change:** show both amounts on course pages, the fees guide and `llms.txt`, with a checked date. Add `price` and `priceCurrency: INR` to the Offer. Rewrite "Why the fee is not printed on this page".
- **Accept when:** page text, structured data and admin prices all match.

### T3. Answer the DCA questions people really ask (Done 26 Dec, still needs a Hindi check)
- **Why:** these searches already show the guide at positions 7 to 9, with almost no clicks.

| Search | Impressions | Position |
|---|---|---|
| dca computer course kitne month ka hota hai | 711 | 6.9 |
| dca kya hota hai | 321 | 9.3 |
| dca me kya kya aata hai | 277 | 8.3 |
| dca me kitne subject hote hai | 275 | 9.0 |
| dca me kya kya sikhaya jata hai | 273 | 9.0 |

- **Where:** `src/lib/guides.ts:489`.
- **Changed:** five short answers in Hindi typed in English letters now open the guide: duration, subjects, what is taught, who can join, and where to do it near Siliguri. "A 6 months diploma" and "a 12 months programme" are fixed too.
- **Still to do:** a Hindi speaker should read the five answers.
- **Limit:** do this once, then stop. Most of these readers will never visit Bagdogra.

### T4. Name the trainer (Quick win, waits for owner details)
- **Why:** reviewers praise "the teacher himself is an engineer", but the About page names nobody. People and AI systems look for who teaches.
- **Where:** `src/app/(site)/about/page.tsx`, plus the guide byline "By the trainers at CODE".
- **Change:** `TODO(gautam)`: name, real qualification, years teaching, photo. Add matching `Person` data.
- **Accept when:** the About page shows a named trainer and the guides link to it.

### T5. Fix review dates that go stale (Done 26 Dec)
- **Why:** the site stores Google's wording from 14 October. One review says "3 weeks ago" on the site and "3 months ago" on Google Maps.
- **Where:** `src/components/site/ReviewsSlider.tsx:330`, data in `src/data/google-reviews.json`.
- **Changed:** the relative date is no longer shown. The snapshot file keeps it.

### T6. Tell Bing after each deploy (Quick win, small)
- Run `npm run indexnow -- --send` after each deploy, starting with T1, T3 and T5.

### T7. Move to the new domain (Planned, only if task 7 is yes)
- Set it as the primary domain in Netlify, set `NEXT_PUBLIC_SITE_URL`, and 301 every old URL to the same path. Verify the new property, submit the sitemap, and use Change of Address if Search Console offers it. Update every listing the same day.
- **Accept when:** three old deep links each return a single 301 to the matching new page.

## 4. AEO and GEO: being the answer

**CODE is already being named.** Google's AI Mode listed it first for "which is the best computer institute in bagdogra for DCA and what are the fees". Search Console counts 5.58K impressions and 17 clicks from Google's AI features. The work now is to make the answer correct.

- **One set of facts everywhere:** name, phone, hours, fees, course length, certificate type. The conflicts are in task 3.
- **Other sites matter:** Google's answers also cited Instagram, Facebook, Justdial and magicpin. Fix those before adding more to `llms.txt`.
- **FAQ markup:** Google stopped showing FAQ rich results on 7 May 2026. Keep the visible questions, but do not spend time on more FAQ schema.

**Monthly check.** Ask these in ChatGPT, Gemini, Perplexity and Google AI Mode. Record whether CODE is named, what is wrong, and which sites are cited.

1. Best computer institute in Bagdogra
2. DCA course fees in Bagdogra
3. Computer course near Bagdogra after Class 12
4. Where can I learn digital marketing in Bagdogra or Siliguri?
5. ADCA course in Siliguri with monthly fees
6. AI or ChatGPT course near Siliguri
7. Is the CODE Bagdogra certificate government recognised?
8. CODE or IIMT in Bagdogra: which is better?

Only Google was checked today. ChatGPT, Gemini and Perplexity still need a first run.

## 5. What not to do now

- **No more area pages.** The eight indexed ones plus the hub got 598 impressions and 2 clicks. Many of the searches are for the place itself, such as "bihar more bagdogra" or "hatighisa to bagdogra distance".
- **No more national "what is DCA" articles.** They raise impressions, not admissions.
- **No bought reviews or links**, and no extra words in the Google business name.
- **Do not judge progress by total impressions.** One guide distorts that number.

## 6. 30-day plan and scorecard

| When | Do |
|---|---|
| Days 1 to 2 | Tasks 1, 2, 3; check the Hindi answers |
| Days 3 to 7 | Decide fees and domain; restart reviews |
| Week 2 | T2, T4; finish profile services and photos |
| Week 3 | Domain move if chosen; Bing; Justdial |
| Week 4 | Local links; AI check; compare with the table below |

| Measure | Today | Aim by 26 January |
|---|---|---|
| Pages not indexed | 9 | 0 to 2 |
| Google reviews | 43 | 48 or more, all genuine |
| Map position, "computer centre in bagdogra" | 3rd | Recheck on a phone in Bagdogra |
| Local queries, clicks | 1 in 73 days | Rising month on month |
| Fee quoted by AI Mode | Wrong or old | Matches the website |
| Enquiries (`contact_click`) | Not set as a key event | Counted weekly |

These are targets, not promises. Google decides rankings, and map results depend heavily on where the searcher is standing.

## Appendix: data notes

- **Hidden queries:** Search Console names only 20 of the 70 clicks and 11,587 of the 28,302 impressions by query. Local totals cover named queries only. The local filter matched place names and "near me", so it includes a few unrelated searches such as "gym near me".
- **"dca":** 2,846 impressions, position 1.7, 7 clicks. A position that high with so few clicks suggests the page is shown inside an AI or answer feature, but that is an inference.
- **Known Google logging issue:** AI feature impressions were under-counted on 9 to 11 November.
- **Devices:** mobile 23,450 impressions and 50 clicks; desktop 4,672 and 20. **India:** 69 of 70 clicks.
- **28-day pages (27 Nov to 24 Dec):** DCA guide 10,721 impressions, 15 clicks; DCA vs ADCA 1,373 and 2; home 439 and 5.
- **Healthy:** sitemap read 25 December with 48 pages; unknown URLs return 404; http redirects to https; canonicals and course structured data are present on the pages checked; AI crawlers are allowed.
- **Not measured:** page speed (Google's test had no quota left and Search Console has too little visitor data), Bing's index count (blocked by a CAPTCHA), and rankings on a phone.
- **Pages sampled:** home, courses, DCA, ADCA, DCA vs ADCA, Siliguri, Bihar More, about, contact, and a 404 test.
