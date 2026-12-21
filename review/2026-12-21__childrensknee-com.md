> Working file for F-0047, by sub-agents of cl-2.f-0047.conductor, 21 Dec 2026. Content review only: medical statements are listed for the surgeon to check, not judged. Names of private people replaced with [the surgeon]. Proposals only.

# Content review: www.childrensknee.com ("OmKneeHealth London: Children's Knee Conditions")

Prepared 21 December 2026 for the surgeon. Pages were fetched with curl on 21 December 2026. Every quotation below is copied from the live page named next to it (whitespace tidied only). Nothing was submitted, no forms were used and nobody was contacted.

**A note on framing.** The brief described this as a children's knee clinic site. The site does not present itself as a clinic. It presents itself as a free reference: "Clear, referenced information on children's knee conditions, written for families and for orthopaedic and sports medicine trainees." (meta description, https://www.childrensknee.com/). It has no booking, phone number, address or contact form. Several findings below follow from that gap.

**Method in brief.** Home page plus every internal link from the header, body and footer, cross-checked against the XML sitemap: 20 unique pages, all returning HTTP 200, and no internal pages exist beyond those in the sitemap. robots.txt was read. Status codes were checked for all 20 internal pages, every in-page anchor, the three content images, the share image and favicons, and all 53 external links. Readability was computed with a simple Python syllable estimator (scripts kept in (working folder) scripts-ck/).

---

## 1. Site map

| URL | Title (as in `<title>`) | Purpose |
|---|---|---|
| https://www.childrensknee.com/ | Home \| Children's Knee Conditions \| OmKneeHealth London | Landing page; splits visitors into "For families" and "For trainees"; table of the six conditions; editorial standards. |
| https://www.childrensknee.com/families/ | For families \| ... | Index of the six families pages. |
| https://www.childrensknee.com/families/acl-injury/ | ACL Injuries in Children: Information for Families \| ... | ACL injury explained for parents. |
| https://www.childrensknee.com/families/osteochondritis-dissecans/ | Osteochondritis Dissecans (OCD) of the Knee: Information for Families \| ... | OCD explained for parents. |
| https://www.childrensknee.com/families/meniscus-injury/ | Meniscus Injuries in Children: Information for Families \| ... | Meniscus tears explained for parents. |
| https://www.childrensknee.com/families/discoid-meniscus/ | Discoid Meniscus: Information for Families \| ... | Discoid meniscus explained for parents (only families page with photographs). |
| https://www.childrensknee.com/families/tibial-spine-fracture/ | Tibial Spine Fractures in Children: Information for Families \| ... | Tibial spine fracture explained for parents. |
| https://www.childrensknee.com/families/patellar-dislocation/ | Kneecap Dislocation in Children: Information for Families \| ... | Kneecap dislocation for parents, with a home exercise plan and five drawings. |
| https://www.childrensknee.com/trainees/ | For trainees \| ... | Index of the six trainee pages. |
| https://www.childrensknee.com/trainees/acl-injury/ | Paediatric ACL Injury: Trainee Guide \| ... | Referenced trainee guide. |
| https://www.childrensknee.com/trainees/osteochondritis-dissecans/ | Juvenile Osteochondritis Dissecans of the Knee: Trainee Guide \| ... | Referenced trainee guide. |
| https://www.childrensknee.com/trainees/meniscus-injury/ | Paediatric Meniscal Injury: Trainee Guide \| ... | Referenced trainee guide. |
| https://www.childrensknee.com/trainees/discoid-meniscus/ | Discoid Lateral Meniscus: Trainee Guide \| ... | Referenced trainee guide. |
| https://www.childrensknee.com/trainees/tibial-spine-fracture/ | Paediatric Tibial Spine Fractures: Trainee Guide \| ... | Referenced trainee guide. |
| https://www.childrensknee.com/trainees/patellar-dislocation/ | Paediatric Patellar Dislocation and Instability: Trainee Guide \| ... | Referenced trainee guide. |
| https://www.childrensknee.com/references/ | Reference list \| ... | All sources, grouped by condition, with DOI links. |
| https://www.childrensknee.com/search/ | Search \| ... | In-browser site search. |
| https://www.childrensknee.com/about/ | About this site \| ... | Purpose, editorial policy, review process, conflicts of interest, contact. |
| https://www.childrensknee.com/disclaimer/ | Medical disclaimer \| ... | General-information disclaimer and urgent-problems advice. |
| https://www.childrensknee.com/privacy/ | Privacy notice \| ... | UK GDPR notice; no cookies or analytics. |

Every title ends with "| Children's Knee Conditions | OmKneeHealth London" (shortened to "| ..." above).

Other files: robots.txt allows everything except `/pagefind/` and points to `https://www.childrensknee.com/sitemap-index.xml`, which lists one sitemap (`sitemap-0.xml`, 20 URLs, no `<lastmod>` dates). `https://www.childrensknee.com/sitemap.xml` returns the site's 404 page with HTTP 404.

---

## 2. What the site offers and who it serves

**Offer.** Information only. There are no services, appointments or treatments offered by the site itself. The disclaimer says so directly: "Nobody involved in this site has examined your child or seen their scans." (https://www.childrensknee.com/disclaimer/).

**Conditions covered (six).** "Six conditions, twelve pages" (https://www.childrensknee.com/): ACL injury, osteochondritis dissecans, meniscus injury, discoid meniscus, tibial spine fracture and kneecap dislocation. "Each condition has a families page and a trainee page."

**Treatments described** (as information, not as an offer), for example:
- ACL: "There are two main paths: a structured exercise programme alone, or surgery followed by the same programme." (https://www.childrensknee.com/families/acl-injury/)
- OCD: drilling, fixation and cartilage repair, in a table with the columns "Situation", "Operation" and "What it does" (https://www.childrensknee.com/families/osteochondritis-dissecans/)
- Meniscus: "Watch and rest", "Repair", "Trimming (partial removal)", "Reshaping a discoid meniscus", "Meniscus transplant" (https://www.childrensknee.com/families/meniscus-injury/)
- Discoid meniscus: "Reshape (saucerisation)" and repair (https://www.childrensknee.com/families/discoid-meniscus/)
- Tibial spine fracture: cast or brace, or keyhole fixation with "strong stitches or small screws" (https://www.childrensknee.com/families/tibial-spine-fracture/)
- Kneecap dislocation: a four-stage exercise plan, MPFL reconstruction and growth-guiding procedures (https://www.childrensknee.com/families/patellar-dislocation/)

**Who it serves.**
- Parents and carers, and young people themselves: "Parents, carers and young people" (https://www.childrensknee.com/) and "This page is for parents, carers and young people." (each families page).
- Teenagers are addressed only within that phrase; pages speak to parents ("your child") rather than to the young person.
- Trainees: "Orthopaedic and sports medicine trainees" (https://www.childrensknee.com/).
- Clinicians in general: each families page links "For clinicians →" to the trainee page.
- Adults with their own knee problems: not served. The site is about children only: "Children's knees are not small adult knees." (https://www.childrensknee.com/about/).
- Referrers (GPs, physiotherapists, school or club staff): not addressed. There is no referral information anywhere on the site.

---

## 3. Strengths

1. **The families pages really are easy to read.** The About page sets a target: "They aim for a reading age of about 9 to 11." (https://www.childrensknee.com/about/). The measured Flesch-Kincaid grades of 4.1 to 5.7 on the six families pages (section 4.6) correspond to roughly ages 9 to 11, so the site meets its own target. Sentences average about 10 words.
2. **Risks are given as natural frequencies, consistently.** For example "13 in 100 young people" (new ACL tear), "About 2 in 1,000" (deep infection) (https://www.childrensknee.com/families/acl-injury/), "About 1 in 3 children who dislocate their kneecap once will have it happen again." (https://www.childrensknee.com/families/patellar-dislocation/). This is the format best understood by parents.
3. **Shared decision-making is built in.** Every families page has "Making the decision together", says "Your child should be part of every discussion about their knee." and gives a printable list of questions, including the useful "How many children of this age does your team treat each year?" (https://www.childrensknee.com/families/acl-injury/). Each page has "Print the questions checklist" and "Print this page" buttons.
4. **Honest about uncertainty.** For example "These studies have weaknesses, and doctors in different countries do not always agree on the best timing." (https://www.childrensknee.com/families/acl-injury/) and "There is limited research on the best treatment for OCD." (https://www.childrensknee.com/families/osteochondritis-dissecans/).
5. **Transparent sourcing and review.** Each page lists "Main sources" with DOI links, review dates and a draft notice when unsigned. The About page commits that "Unpublished unit data and expert opinion are labelled as such". All 50 DOI links are registered (doi.org answers with a redirect, not 404).
6. **Practical home advice on the kneecap page.** "The first few days at home" and "Exercises, stage by stage" give concrete, safe-sounding steps ("Wrap an ice pack, or a bag of frozen peas, in a tea towel.") with five original drawings, each with a text alternative (https://www.childrensknee.com/families/patellar-dislocation/).
7. **Sound accessibility and technical basics.** Every page has `lang="en-GB"`, a viewport meta tag, a "Skip to main content" link, exactly one `<h1>` and no skipped heading levels. All three `<img>` elements have descriptive alt text, and the five SVG drawings use `role="img"` with `aria-labelledby`. Body text contrast is well above WCAG AA (section 4.7). Dark mode and reduced-motion preferences are handled in the CSS.
8. **Privacy by design.** "This site collects no personal data, sets no cookies and runs no analytics." (https://www.childrensknee.com/privacy/). There is no cookie banner to get in the way on a phone.

---

## 4. Issues, ranked by impact on a worried parent on a phone

### 4.1 (Highest) No way to reach the surgeon, and visible placeholder text where contact details should be

- https://www.childrensknee.com/about/, under "Contact": "[Contact details to be added by the site owner.] This site cannot give advice about an individual child."
- https://www.childrensknee.com/about/, under "Conflicts of interest": "[Statement to be completed by the site owner. State any funding, industry relationships or commercial interests of the authors and reviewers, or confirm there are none.]"
- https://www.childrensknee.com/privacy/: "[Legal entity name, address and contact email to be added by the site owner.]" and "[Name the hosting provider and link to its privacy policy once hosting is confirmed.]"
- No page has a phone number, email link (`tel:` or `mailto:`), booking link or form. `/contact/` and `/book/` return 404. The footer tagline "Holistic knee care, personalised." suggests a clinical service, but the site never says who provides it, where or how to be seen.

**Why it matters.** A parent who has just read that their child may need surgery has nowhere to go next, and the square-bracketed notes look unfinished, which undermines trust in everything else.

**Proposed fix.** Decide what the site is for. If it should lead to appointments, add a short "See the surgeon" block (name as the surgeon wishes, clinic, phone as a tap-to-call link, email, referral route) to the header on mobile and to the end of every families page. If it is to stay purely educational, say so plainly and replace the placeholders with real content or remove the headings until ready. Either way, remove all square-bracket placeholders before the site is promoted.

### 4.2 Every condition page tells parents not to rely on it, while also saying it was reviewed

On all 12 condition pages, at the top:
- "Draft. This page has not yet been signed off by a named author and clinical reviewer. Do not rely on it until the review details below are complete."
- "Written by" / "To be confirmed", "Clinical reviewer" / "To be confirmed", but also "Last reviewed" / "4 October 2026" (2 November 2026 on the kneecap page).

At the bottom of each families page: "Written by: [author name, role]" and "Reviewed by: [clinical reviewer, role]". The families index labels every link "Read the families page (draft)".

**Why it matters.** "Do not rely on it" is the first thing a parent reads, above the content. "Last reviewed" next to "To be confirmed" is contradictory and could be read as the page having been clinically reviewed when it has not. The home page also promises "Every page shows its author, clinical reviewer and review dates."

**Proposed fix.** Complete clinical sign-off (this review's section 5 is a starting checklist), then fill in names and roles and remove the draft banner. Until then, relabel "Last reviewed" as "Drafted" or "Last edited" so the date is not mistaken for a clinical review.

### 4.3 Four of six families pages have no "when to get help urgently" section

The ACL and kneecap pages each end with a clear "When to get help urgently" list, for example "the knee locks and will not straighten" (https://www.childrensknee.com/families/acl-injury/). The OCD, meniscus, discoid meniscus and tibial spine fracture pages have no equivalent section. They do contain scattered advice (for example "See a doctor sooner if the knee locks, catches or swells." on the OCD page), but nothing a parent can find quickly, and no post-operative warning signs (wound, temperature, calf pain) even though all four pages describe surgery. The About page states that families pages "are also checked for reading level and for clarity of the "when to get help" advice."

**Proposed fix.** Add the same boxed "When to get help urgently" section to all six families pages, with condition-specific items agreed by the surgeon, and link it from the "On this page" contents near the top so it is one tap away on a phone.

### 4.4 The home page talks about the site, not about the parent's problem

The first screen reads: "Children's knee conditions, explained properly" then "One site, two audiences. Families get plain English answers. Trainees get graded evidence and references. Both read the same clinical facts, reviewed by named clinicians." The families card says "Short sentences, no jargon, natural frequencies instead of percentages." The conditions table uses medical names only ("Osteochondritis dissecans", "Tibial spine fracture") with links labelled "Families page" and "Trainee page". Half the home page is aimed at trainees ("Classification, imaging, management algorithms and outcomes.").

**Why it matters.** "natural frequencies" is itself jargon. A parent arrives with a symptom ("knee swelled after football", "kneecap popped out", "knee clunks") rather than a diagnosis, and has to tap through two levels to reach anything useful.

**Proposed fix.** Lead with a families-first line and a "What is happening to your child's knee?" list that uses everyday words and links straight to the families pages, for example "Kneecap popped out", "Knee swelled quickly after a twist", "Knee clunks or will not straighten", "Aching knee with sport for weeks". Replace "natural frequencies instead of percentages" with "risks given as '1 in 10', not percentages". Move the trainee path lower on the page.

### 4.5 Missing content a parent would look for

Searches of the page text found no mention of any of the following:
- What happens at a first appointment (how long, what to bring, scans, who will be there).
- How to be referred, NHS or private routes, fees or insurance.
- Information written for the child or teenager directly (the pages address the parent: "your child").
- The day of surgery and the first days at home after an operation: anaesthetic, pain relief, dressings, bathing, return to school (the word "school" appears only once, about injury prevention: "Ask your child's coach or school whether they use one.").
- Common childhood knee complaints not covered at all, such as Osgood-Schlatter disease or general knee pain in active children. The site covers six conditions only.

**Proposed fix.** Add, in priority order: a "Your first visit" page; a "Before and after an operation" page shared by all conditions; a short "For young people" version of each page or a section headed "If you are the patient"; and a "How to see the surgeon" page (ties in with 4.1). Consider adding Osgood-Schlatter disease and anterior knee pain as the next condition pages, as these are not covered.

### 4.6 Clarity, jargon and reading age

**Reading age (computed).** Main body text only (from "Key facts" to "About this page"; whole `<main>` text for the home, families index and About pages). FRE = Flesch Reading Ease (higher is easier, 60 to 70 is "plain English"); FK = Flesch-Kincaid grade (US school grade; add about 5 for age). Two measures are given: "all text" counts every line, including headings, list items and table cells, as a sentence; "prose only" counts only full sentences of six or more words ending in a full stop, question mark or exclamation mark, which is fairer to pages with many tables.

| Page | Words (all text) | FRE (all text) | FK grade (all text) | FRE (prose only) | FK grade (prose only) |
|---|---|---|---|---|---|
| Home https://www.childrensknee.com/ | 260 | 53.6 | 6.9 | 61.1 | 7.0 |
| Families index https://www.childrensknee.com/families/ | 269 | 58.4 | 7.3 | 66.0 | 7.5 |
| ACL https://www.childrensknee.com/families/acl-injury/ | 1,865 | 78.0 | 4.6 | 76.2 | 5.3 |
| OCD https://www.childrensknee.com/families/osteochondritis-dissecans/ | 1,626 | 78.7 | 4.4 | 78.2 | 5.0 |
| Meniscus https://www.childrensknee.com/families/meniscus-injury/ | 1,409 | 75.6 | 4.9 | 73.5 | 5.7 |
| Discoid meniscus https://www.childrensknee.com/families/discoid-meniscus/ | 1,195 | 74.9 | 5.0 | 73.4 | 5.6 |
| Tibial spine fracture https://www.childrensknee.com/families/tibial-spine-fracture/ | 1,274 | 79.7 | 4.1 | 78.9 | 5.0 |
| Kneecap dislocation https://www.childrensknee.com/families/patellar-dislocation/ | 2,616 | 82.6 | 4.1 | 82.2 | 4.3 |
| About https://www.childrensknee.com/about/ | 399 | 62.7 | 6.9 | 63.0 | 7.6 |
| (For comparison) Trainee ACL https://www.childrensknee.com/trainees/acl-injury/ | 3,502 | 42.0 | 9.0 | 39.4 | 10.0 |

The syllable estimator is approximate, so treat differences of a few points as noise. The condition pages are very readable. The pages that are hardest to read are the two a parent sees first: the home page and the families index.

**Jargon and confusing wording (quoted).**
- The abbreviation "OCD" is used throughout the osteochondritis dissecans page and in its title, for example "Most children with OCD get better without surgery" (https://www.childrensknee.com/families/osteochondritis-dissecans/). Most parents know OCD as obsessive-compulsive disorder. Fix: spell it out on first use in every section, or use a plain name such as "a weak patch of bone under the knee cartilage (osteochondritis dissecans)", and avoid "OCD" in the page title and share text.
- "Other names for it are tibial eminence fracture or intercondylar eminence fracture." (https://www.childrensknee.com/families/tibial-spine-fracture/). Useful for searching, but adds two more hard terms. Fix: keep, but move to a "Words you may hear" box.
- "More common in displaced fractures treated without surgery" (tibial spine risk table). "Displaced" is not defined on the page, which elsewhere says "moved". Fix: "More common when the bone piece has moved and is treated without surgery".
- "Crutches with partial weight." (https://www.childrensknee.com/families/meniscus-injury/) and "Crutches with part weight for about 6 weeks" (https://www.childrensknee.com/families/discoid-meniscus/). Fix: "Crutches, putting only some weight through the leg".
- "Children with very flexible joints, including those with Ehlers-Danlos syndrome or Down syndrome, dislocate more often." (https://www.childrensknee.com/families/patellar-dislocation/). Fine for most readers, but name-drops a syndrome without explanation. Fix: add "(a condition that makes joints very bendy)".
- "Reshape (saucerisation)." (https://www.childrensknee.com/families/discoid-meniscus/). Explained by the sentence that follows, so a minor point.
- The longest sentence on any families page packs three statistics into 38 words: "In one study followed for about 10 years, early signs of wear on X-ray were seen in about 1 in 4 knees after reshaping and repair, about 2 in 5 after reshaping alone, and nearly 9 in 10 after most of the meniscus was removed." (https://www.childrensknee.com/families/discoid-meniscus/). Fix: present as a three-row table or three bullet points.
- Overlapping repair-failure figures on the meniscus page (see section 6).

### 4.7 Accessibility

- **lang attribute:** present on every page (`en-GB`). No issue.
- **Images:** 3 `<img>` elements on the site (all on the discoid meniscus page), all with descriptive alt text. The 5 drawings on the kneecap page are inline SVG with `role="img"` and `aria-labelledby`. No issue.
- **Heading order:** every page has one `<h1>` and no skipped levels. No issue.
- **Link text:** no "click here" or "read more". However, the same link text points to different places:
  - Home page conditions table: "Families page" (6 times) and "Trainee page" (6 times).
  - Families index: "Read the families page (draft)" (6 times); trainee index: "Read the trainee page (draft)" (6 times).
  - Each families page has both "For trainees" and "For clinicians →" pointing to the same trainee page.
  Screen-reader users who list links hear six identical items. Fix: add the condition name, either visibly ("ACL: families page") or with an `aria-label` or visually hidden text. Drop the duplicate "For clinicians →" link or point it somewhere different.
- **Colour contrast (from the CSS custom properties, computed with the WCAG formula):** body text #22312a on #faf7ef is 12.7:1; muted text #45564c is 7.3:1; the softest text #5c6a62 is 5.3:1 on the page background and 4.95:1 on the alternate panel colour; links #16382d are 12.0:1; navigation #faf7ef on #0e2b22 is 14.1:1. In dark mode the softest text is 6.8:1 and links 14.7:1. All pass AA for normal text. The gold (#b58f47, 2.8:1) and sage (#7c9284, 3.1:1) colours would fail as text, but the CSS does not appear to use them for text; they are used for borders and accents. Not tested in a browser.

### 4.8 Mobile

- Viewport meta tag (`width=device-width, initial-scale=1`) is present on all 20 pages. The navigation wraps, and the CSS has breakpoints at 400, 640 and 720 px.
- **Tables will need sideways scrolling on a phone (inferred from the CSS, not observed on a device).** Tables sit in a scrolling wrapper (`.table-wrap{overflow-x:auto}`), and each cell has a minimum width (`min-width:9rem`, first column `8rem`). A three-column table therefore needs at least 26rem (about 416 px), wider than a typical phone screen. Several key tables have three columns, including the ACL comparison of "Rehab alone (no surgery)" with "Surgery plus rehab" and the "What are the risks?" table. Parents may not notice that there is more to the right. Fix: on narrow screens, stack each row as a card, or reduce the minimum widths, or add a visible "swipe to see more" hint.
- **Length.** The kneecap page is about 3,000 words and the ACL page about 2,200. The "On this page" contents list helps, but on a phone it sits below the draft banner and author box. Fix: make the contents list collapsible and put "Key facts" and "When to get help urgently" first.
- **No pictures on four families pages.** ACL, OCD, meniscus and tibial spine pages have no images or diagrams, although they describe anatomy that is hard to picture ("small, carefully placed tunnels that cross only a tiny part of the growth plate", ACL page). Fix: add simple drawings like those on the kneecap page.

### 4.9 Out-of-date content, consistency and broken links

- **Dates are current.** Pages say "Page updated 4 October 2026" (About, Disclaimer, Privacy); condition pages "Last reviewed 4 October 2026" (kneecap: "2 November 2026"); footer "© 2026 OmKneeHealth London." There is no news section or dated news.
- **Date format is inconsistent.** The top of each page says "Next review due" "4 October 2027", the bottom says "Next review due: Oct 4, 2027" (US format; kneecap page "Nov 2, 2027"). Fix: use "4 October 2027" in both places.
- **Internal links:** all 20 pages return 200; every "On this page" anchor resolves to a matching `id`; the three images, the share image (`/og-image.png`) and favicons return 200. No broken internal links found.
- **External links (53):** 50 are DOI links, all registered (doi.org returns a 302 redirect; an unregistered DOI returns 404). Publisher sites (SAGE, BMJ, Wiley and others) answered automated requests with 403, so the final article pages could not be confirmed by script; this is normal bot blocking, not evidence of broken links. Two direct Wiley links (https://arthroscopyjournals.onlinelibrary.wiley.com/doi/10.1002/arj.70361 and https://arthroscopyjournals.onlinelibrary.wiley.com/doi/10.1002/ars2.70067) returned 403 for the same reason; worth a manual click. The AAOS guideline PDF returns 200.
- `/sitemap.xml` returns 404. Not harmful, since robots.txt points to `/sitemap-index.xml`, but adding a redirect costs nothing. The sitemap has no `<lastmod>` dates; adding them helps search engines notice review updates.

### 4.10 SEO and sharing basics

- Every page has a `<title>`, a meta description, Open Graph tags (`og:title`, `og:description`, `og:url`, `og:image`, `og:locale` en_GB), `twitter:card` "summary" and a canonical link. Twelve condition pages carry `MedicalWebPage` structured data with `lastReviewed`. Good.
- **Titles are long.** Condition page titles run to 87 to 120 characters, for example "Osteochondritis Dissecans (OCD) of the Knee: Information for Families | Children's Knee Conditions | OmKneeHealth London" (120). Search results typically show about 60, so the brand and often the audience are cut off. Fix: shorter titles such as "Kneecap dislocation in children: a guide for parents | OmKneeHealth".
- **The brand name does not say what the site is.** "OmKneeHealth London" plus "Holistic knee care, personalised." gives no hint that this is about children or who the surgeon is. Fix: a one-line strapline on every page ("Children's knee information from [named surgeon], [hospital], London"), once 4.1 is decided.
- Every page shares the same `og:image`. Fix: a condition-specific image (for example one of the drawings) would make shared links more recognisable.
- The structured data's `lastReviewed` (for example "2026-10-04") is published while the page says no clinical reviewer has signed it off (see 4.2).

---

## 5. Medical statements for the surgeon to check

Listed for checking only. They are **not** judged as right or wrong here. The families pages are covered in full for outcomes, rates, timings, risks, indications and statistics. The six trainee pages contain several hundred cited statements; an appendix at the end lists every line containing a percentage (178 lines), copied verbatim.

### 5.1 https://www.childrensknee.com/families/acl-injury/

1. "ACL injuries in children are becoming more common, mostly through sport."
2. "Recovery takes many months. Most young people return to sport after 9 to 12 months."
3. "The knee swells within a few hours (this is bleeding inside the joint)"
4. "A knee that swells quickly after a twisting injury should always be checked by a doctor. Quick swelling usually means something inside the knee is damaged."
5. "Damage to a growth plate can cause one leg to grow shorter, longer or slightly bent."
6. "In younger children, the ACL can pull off a small piece of bone instead of tearing."
7. "Children's knees are naturally looser."
8. "If the knee is "locked" and cannot straighten fully, an MRI is usually done quickly. A locked knee can mean a torn meniscus that needs early surgery."
9. Treatment table: rehab alone "At least 3 to 6 months of rehab"; surgery "At least 9 months before full sport"; "Children with no other knee damage and a knee that stays stable in daily life" versus "Children with other damage that needs repair, or a knee that keeps giving way".
10. "International experts agree surgery should be considered when:" "there is other damage in the knee that can be repaired, such as a torn meniscus", "the knee keeps giving way, even after a good rehab programme", "the child cannot do the activities that matter to them without the knee giving way".
11. "Studies suggest that children whose surgery is delayed, or who have no surgery, are more likely to have further damage to the meniscus and cartilage. The more often the knee gives way, the higher this risk seems to be."
12. "The tendon below the kneecap is usually avoided while a child is growing. Donor tissue is not usually recommended, as it tears more often in young people."
13. "ACL surgery in growing children should be done in a specialist centre with experience in children's knees and rehab."
14. Risk table: "The new ACL tears" "13 in 100 young people" "The biggest risk. It is highest in the first year and with an early return to sport."
15. "ACL tear in the other knee" "14 in 100 young people"
16. "Effect on growth" "About 2 in 100"
17. "Stiff knee" "Uncommon" "Rare in children aged 13 or under. Early physio helps prevent it."
18. "Deep infection" "About 2 in 1,000" "Treated with antibiotics and sometimes a washout operation."
19. "Further damage without surgery" "About 1 in 5 over 4 years" "In one study of children treated without surgery, this many developed a new meniscus tear."
20. "Most growth problems are small. When they do happen, they can usually be treated, especially if found early."
21. "Start jogging once the knee stays settled after 10 minutes."
22. "After surgery: at least 9 months before full sport."
23. "Turning and twisting sports (football, netball, rugby): ideally not before 12 months, as the risk of a new tear is highest in the first year."
24. "If your child has surgery while still growing, they will need check-ups until their growth plates close. This is usually in the mid to late teens."
25. "Measure your child's height at home. If they grow more than 6 cm in 6 months, contact the team, as the next check-up may need to come sooner."
26. "Warm-up programmes can cut leg injuries in young players by about half."

### 5.2 https://www.childrensknee.com/families/osteochondritis-dissecans/

1. "Most children with OCD get better without surgery, especially if found early while they are still growing."
2. "It mostly affects active children and teenagers, more often boys."
3. "About half to two thirds of stable OCD areas heal within 6 to 12 months without surgery."
4. "In the knee, OCD most often affects the inner rounded end of the thigh bone (about 3 in 4 cases)."
5. "OCD is uncommon. It is rare before age 6 and becomes more common in the teenage years. Boys are affected 2 to 4 times more often than girls"
6. "About 1 in 7 children with OCD have a relative who has had it."
7. "Leg alignment, body weight, an unusually shaped meniscus and low vitamin D levels may play a part."
8. "Up to 3 in 10 children have it in both knees, sometimes without pain in the second knee."
9. "See a doctor if your child has knee pain with sport that lasts more than a few weeks."
10. "In children aged about 6 to 8, the bone at the end of the thigh grows unevenly. This can look like OCD on an X-ray but is normal."
11. "Children with open growth plates (still growing) heal much better than those who have stopped growing."
12. "Doctors usually try this for at least 3 to 6 months."
13. Staged plan: "Protect (about 4 to 6 weeks).", "Rebuild (about 6 to 12 weeks).", "Return (from about 3 to 4 months)."
14. "Your child will have X-rays every 6 to 8 weeks or so to check progress. If the area is not healing after 3 to 6 months, or symptoms get worse, surgery may be suggested."
15. Indications: "a stable OCD area has not healed after 3 to 6 months of treatment without surgery", "the piece is unstable, partly loose or has come off", "the knee catches, locks or swells", "growth has nearly finished, as healing without surgery is less likely".
16. "A 2023 trial found both work equally well by 2 years."
17. "Some metal screws need a second operation to remove them. Dissolvable pins avoid this."
18. "Cartilage repair operations are rarely needed in children, and there is less information about how well they work long term."
19. After drilling: "Physiotherapy starts from about week 2.", "Crutches for about 6 weeks before full weight on the leg.", "Return to sport after about 4 to 6 months."
20. "After drilling for a stable area that has not healed, most studies report healing in 8 to 10 out of every 10 children."
21. Healing less likely when: "the OCD area is large", "it is in an unusual place, such as the outer thigh bone or the kneecap", "the knee swells, catches or locks", "growth has nearly finished".
22. "If a loose piece is not treated, the joint surface can be left uneven. This may raise the risk of arthritis at a younger age, though the exact risk is not known."

### 5.3 https://www.childrensknee.com/families/meniscus-injury/

1. "A torn meniscus in a child can usually be repaired, and children heal better than adults."
2. "They protect the knee from arthritis later in life."
3. "In teenagers, tears usually follow a twisting injury and often happen with an ACL tear."
4. "Recovery takes about 4 to 6 months before full sport."
5. "Losing part of a meniscus raises the risk of arthritis at a young age."
6. "At birth, blood reaches the whole meniscus. This slowly reduces with age, and by about age 10 to 12 it reaches only the outer part, as in adults."
7. Table: "Teenagers, rare under 10"; "Often under 10, sometimes as young as 2 or 3"; "An ACL tear (in about half of cases)".
8. "Examination tests for a torn meniscus are less reliable in children than in adults."
9. "MRI can be misleading in children. The rich blood supply can look like a tear when there is none. Some tears, especially at the back of the inner meniscus, can be missed."
10. "No surgery. Avoid twisting and turning sports for about 12 weeks."
11. "Tears too damaged to hold stitches. This should be uncommon in children."
12. "Rarely, for teenagers with pain after losing most of a meniscus"
13. "even tears in areas with poor blood supply often heal in children"
14. "tears repaired soon after injury tend to heal better, though a delay does not rule out repair"
15. "Surgeons still recommend trying repair, because when a repair fails, often only part of it has failed."
16. Recovery table: "Weeks 0 to 6" "Crutches with partial weight. No deep bending of the knee."; "From 3 to 4 months" "Running"; "From 4 to 6 months" "Twisting, turning and contact sports".
17. "Healing takes about 6 months on average."
18. "In children under 10, a short period in a splint can help with pain, especially after discoid meniscus surgery."
19. "Ten years after surgery, arthritis was uncommon, and less common after repair than after removal."
20. "In one study, 24 of 26 young athletes returned to their previous level."
21. "About 1 in 6 repairs needed further surgery in a review of 301 repairs in children."
22. "In a larger study of 907 meniscus operations in children, about 1 in 11 needed another operation, on average 2 years later."
23. "Repeat tears are more common with complex and bucket-handle tears"
24. "The risk of a repair failing is highest in the first year."
25. "In a large recent study, about 1 in 5 children had a problem in the first months after repair, such as stiffness or the repair not holding. About 1 in 11 repairs failed."
26. "After reshaping and repair of a discoid meniscus, most children do very well, and repeat clunking is rare. Reshaping gives better results than removing the whole meniscus"

### 5.4 https://www.childrensknee.com/families/discoid-meniscus/

1. "Most discoid menisci never cause problems and need no treatment."
2. "It is found in about 3 to 5 in 100 people in Western countries, and more often in people of Asian heritage."
3. "It affects about 3 to 5 in 100 people in Western countries, and 10 to 15 in 100 people in East Asia."
4. "It is not caused by anything the child or parents did, and it is not caused by sport."
5. "It often affects both knees."
6. "Its fibres are less organised and it has a poorer blood supply, so it tears more easily than a normal meniscus."
7. "A painless clunk on its own usually just needs a check-up."
8. "Painless clunk only" "Usually watched. Doctors are not agreed on whether to operate."
9. "There is no benefit in operating on a discoid meniscus that causes no symptoms, including in the other knee."
10. "The extra tissue in the centre is trimmed away, leaving a normal-width rim of about 6 to 8 mm around the edge."
11. "In the past, the whole meniscus was often removed. This is now avoided, because it leads to more arthritis in the long term."
12. Recovery table: reshaping only "Full weight straight away", "Gradually from about 8 weeks"; reshaping plus repair "Crutches with part weight for about 6 weeks", "Hinged brace limiting bending, for about 6 weeks", "Usually from 3 to 4 months, once movement and strength are back"; both "From about 2 weeks" (physiotherapy).
13. "For children under about 6, a straight knee splint may be used for about 4 weeks after surgery."
14. "Most children do well after reshaping, with good knee function and little pain. Repeat clunking is uncommon."
15. "Results are better in younger children, and when surgery is not delayed for a long time after symptoms start."
16. "In one study followed for about 10 years, early signs of wear on X-ray were seen in about 1 in 4 knees after reshaping and repair, about 2 in 5 after reshaping alone, and nearly 9 in 10 after most of the meniscus was removed."
17. "Results can slowly worsen over many years."
18. "Removing a lot of meniscus can rarely lead to a problem with the bone and cartilage of the outer thigh bone (osteochondritis dissecans)."

### 5.5 https://www.childrensknee.com/families/tibial-spine-fracture/

1. "A tibial spine fracture is the childhood version of an ACL injury. With the right treatment, most children make a good recovery."
2. "It mostly affects children aged 8 to 14."
3. "Fractures that have not moved are treated in a cast or brace. Fractures that have moved usually need keyhole surgery."
4. "Most children return to sport, usually 6 to 9 months after surgery."
5. "In children, the bone is still partly soft cartilage and is weaker than the ligament."
6. "It is uncommon, about 3 in every 100,000 children each year, but becoming more common as more children play sport."
7. "Boys are affected more often after age 10. Girls tend to be affected a little younger (around 11 to 12) than boys (around 13 to 14)."
8. "These fractures can be missed on a quick look at an X-ray."
9. "About 1 in 3 children with this fracture have another injury in the knee, most often to a meniscus."
10. Types table: type 1 "Cast or brace"; type 2 "Cast if it can be put back in place. Surgery if not, or if something is trapped under it."; type 3 "Usually surgery"; type 4 "Surgery".
11. "MRI changes the grade in about 1 in 3 children."
12. "This works best within 48 hours of the injury."
13. "The leg is then held in a long cast or brace, either straight or slightly bent, for about 4 to 6 weeks."
14. "It is held with strong stitches or small screws. Both work well."
15. "Often needed to remove the screw (about 6 in 10 children in one study)"; stitches "Rarely needed"; results "Similar to screws".
16. "Open surgery, through a larger cut, is sometimes used instead. Results are similar."
17. "If surgery is needed, it is best done within about 3 weeks of the injury. In a large study, a meniscus tear was found at surgery in about 1 in 5 children operated on within 3 weeks, but in about 2 in 5 when surgery was later."
18. "If your child's knee swells quickly after an injury, ask about an MRI scan within 1 to 2 weeks."
19. "Children who start moving the knee within 4 weeks of treatment are much less likely to get a stiff knee."
20. Recovery table: "Weeks 0 to 4" "Hinged brace. Gentle bending, usually up to 90 degrees. Crutches with limited weight. Physiotherapy starts."; "6 to 9 months" "Return to sport, after strength and movement tests".
21. "Stiff knee" "About 1 in 9 after surgery (10 to 29 in 100 in some studies)" "Sometimes needs a further operation to free the knee."
22. "Slightly loose knee" "Common on examination" "Most children do not notice it and have good function"
23. "Later ACL tear" "About 1 in 5 after surgery in one large study"
24. "Bone not healing" "Less than 1 in 100" "More common in displaced fractures treated without surgery"
25. "Growth problems" "Rare" "A screw across the growth plate can affect growth."
26. "Things that raise the risk of stiffness include an ACL tear at the same time, an injury not from sport (such as a road accident), being under 10, and a cast after surgery."

### 5.6 https://www.childrensknee.com/families/patellar-dislocation/

1. "It is most common between the ages of 10 and 17, and many happen during sport."
2. "After a first dislocation, most children are treated with exercises, not surgery."
3. "About 1 in 3 children who dislocate their kneecap once will have it happen again."
4. "Surgery is advised if a piece of bone or cartilage breaks off, or if the kneecap keeps coming out."
5. "It works like a seat belt and provides about half of the hold against the kneecap slipping outwards."
6. "About 1 in 10 happen after a direct blow to the inner side of the kneecap."
7. "Up to 9 in 10 children who dislocate their kneecap have at least one."
8. "A shallow groove. The groove is flatter than usual, so there is less to hold the kneecap in place. This is the most important risk factor."
9. "Children with very flexible joints, including those with Ehlers-Danlos syndrome or Down syndrome, dislocate more often."
10. "Studies have found that between 1 in 10 and more than half of these children have a relative with the same problem."
11. "Children who have already dislocated their kneecap are about 7 times more likely to do so again."
12. "Sudden first injuries are more common in boys. Repeated dislocations are more common in girls."
13. "In children under about 10, the groove is still mostly cartilage, so MRI shows it better than X-rays."
14. "Hold it on the knee for up to 20 minutes, up to once an hour."
15. "Children recover fastest when the brace is used for as short a time as possible."
16. "Most children walk normally within about 1 week."
17. Exercise plan (frequencies, holds, repetitions), for example "Do these 3 to 4 times a day.", "Hold for 5 seconds. Repeat 8 to 12 times.", "Let gravity straighten the knee for 10 to 15 minutes."
18. "A loose piece larger than about 5 mm, a torn thigh muscle attachment, or the kneecap keeps coming out"
19. "Treatment without surgery is the standard choice after a first dislocation. Studies have not shown that surgery after a single dislocation gives better results."
20. "Surgery is advised straight away if the MRI shows a loose piece of bone or cartilage larger than about 5 mm. In children, surgeons consider fixing the piece back in place, even if it is only cartilage."
21. "After 3 or more dislocations, 8 or 9 in 10 children keep having problems, even with good physiotherapy."
22. "Each dislocation can damage the smooth cartilage behind the kneecap. Over many years this can lead to pain and arthritis."
23. "In growing children, the surgeon uses X-ray pictures during the operation to fix it below the growth plate, so growth is not affected."
24. "It can often be done as day surgery."
25. "The groove can be deepened in an operation called a trochleoplasty. This is a specialist operation and is only done after the growth plates have closed."
26. "Without surgery, the main risk is that the kneecap comes out again. This happens in about 1 in 3 children. It is more likely in younger children, those with a shallow groove or high-riding kneecap, and those who have dislocated before."
27. "After MPFL surgery, one large review found that about 1 in 4 people had a problem. Problems included a broken kneecap, the kneecap slipping again, a stiff knee and pain. That review was not limited to children."
28. "your child still cannot take weight on the leg 48 hours after the injury" (urgent-help list)

### 5.7 Other pages

- https://www.childrensknee.com/about/: "Children's knees are not small adult knees. Growth plates, different injury patterns and a long recovery change the questions a family asks and the decisions a surgeon makes."
- https://www.childrensknee.com/disclaimer/: "If a child has a knee that locks and will not straighten, a hot, red or leaking wound after surgery, new calf pain or swelling, or cannot put weight on the leg, contact their surgical team or local urgent care service."
- https://www.childrensknee.com/families/ repeats each families page's summary, for example "A torn meniscus in a child can usually be repaired, and children heal better than adults."

---

## 6. Best section to rewrite, and best explainer topic

### 6.1 Section to rewrite in plain English: "Outlook and risks" on the meniscus page

**URL:** https://www.childrensknee.com/families/meniscus-injury/ (section "Outlook and risks")

**Current text, verbatim:**

> Results of meniscus repair in children are generally very good, and better than in adults. Ten years after surgery, arthritis was uncommon, and less common after repair than after removal.
>
> Most children return to sport. In one study, 24 of 26 young athletes returned to their previous level.
>
> About 1 in 6 repairs needed further surgery in a review of 301 repairs in children.
>
> In a larger study of 907 meniscus operations in children, about 1 in 11 needed another operation, on average 2 years later.
>
> Repeat tears are more common with complex and bucket-handle tears (a large tear that flips into the middle of the knee).
>
> The risk of a repair failing is highest in the first year.
>
> In a large recent study, about 1 in 5 children had a problem in the first months after repair, such as stiffness or the repair not holding. About 1 in 11 repairs failed.
>
> After reshaping and repair of a discoid meniscus, most children do very well, and repeat clunking is rare. Reshaping gives better results than removing the whole meniscus, which used to be common.

**Why this section.** It answers the question parents most want answered ("Will the repair work?"), but it gives four different-sounding figures ("1 in 6", "1 in 11", "1 in 5", "1 in 11") from four studies, each measuring something slightly different (further surgery, another operation, any problem, failure), with no guidance on which applies to their child. The same page tells parents to "Ask the surgeon to explain the chance that a repair may fail", so a clear answer here would directly support that conversation. The other families pages are already plainly written; this is the clearest case where the words are simple but the message is not.

**Suggested shape for the rewrite (content to be decided by the surgeon, not changed here):** one headline sentence on how often a repair needs another operation, chosen by the surgeon; a short "What makes a repair more likely to need more surgery" list; a "What happens if a repair fails" sentence (the page already says "often only part of it has failed"); and the study details moved into a "Where these numbers come from" box underneath.

### 6.2 Best topic for an animated or interactive explainer: the growth plate, and why it changes ACL treatment in children

**Why this topic.**
- It is the idea the whole site rests on: "Children's knees are not small adult knees. Growth plates, different injury patterns and a long recovery change the questions a family asks and the decisions a surgeon makes." (https://www.childrensknee.com/about/).
- It is currently explained only in words, on a page with no pictures. The ACL page has no images and asks parents to picture "methods that go around or stay clear of the growth plates", "small, carefully placed tunnels that cross only a tiny part of the growth plate" and "methods close to those used in adults" (https://www.childrensknee.com/families/acl-injury/).
- One explainer serves three pages. The same concept explains why "the ACL can pull off a small piece of bone instead of tearing" (tibial spine fracture), why the kneecap ligament is "fixed below the growth plate so that the leg keeps growing normally" (kneecap page) and why still-growing children heal OCD better ("Children with open growth plates (still growing) heal much better than those who have stopped growing.").
- It addresses parents' biggest fear on the ACL page, the risk to growth: "One leg may grow shorter, longer or slightly bent."

**Suggested content.** (1) A knee seen from the front showing the growth plates as glowing bands that thin and close as a slider moves from "younger child" to "nearly grown". (2) The same twist shown twice: in a young child the ligament pulls off a piece of bone, in an older teenager the ligament itself tears. (3) Three panels matching the page's three growth stages, showing how the new ligament avoids or only just crosses the growth plate. (4) A closing panel explaining why check-ups continue "until their growth plates close". The surgeon should approve every frame; the slider should illustrate, not recommend a treatment for an individual child.

The kneecap dislocation page would be the runner-up, but it already has five clear drawings, so an animation would add less there.

---

## Appendix: trainee pages, every line containing a percentage (verbatim, for the surgeon to check)

Extracted automatically from the main text of the six trainee pages, between "Key points" and "References". Some lines are table cells and appear without their row label; check them on the page.


### https://www.childrensknee.com/trainees/acl-injury/
- MRI has a high negative predictive value (97%) but a modest positive predictive value (59%).
- Sex: young female athletes have 3 to 7 times the injury rate of males. Reconstruction rates were 15% higher in adolescent girls.
- Haemarthrosis: in pooled series of 186 acute paediatric haemarthroses, 52% had an ACL rupture. [Al-Hadithy 2013]
- 80% under 12 years
- 90% over 12 years
- The distal femoral physis provides about 70% of femoral growth. The proximal tibial physis provides about 55% of tibial growth. An insult near the end of growth can still cause premature closure. [Al-Hadithy 2013; Ardern 2018]
- Partial tears: 31% of one mixed cohort needed reconstruction after structured rehab. Under-14s with a stable knee may be managed non-operatively. [Kocher 2002, via Al-Hadithy 2013]
- Early ACLR: lower medial meniscal (RR 0.41, 95% CI 0.30 to 0.56) and medial condylar chondral injury (RR 0.53). Lateral meniscus not significant (RR 0.71, 0.46 to 1.08).
- Instability 75% non-operative or delayed vs 13.6% early ACLR. Meniscal tear OR 12.2 (95% CI 1.55 to 96.3).
- New meniscal injury in 19.5% at about 4 years. 33% went on to ACLR.
- Prepubescent (age 8): ACLR within 3 months recommended by 70% of POSNA vs 17% of EPOS respondents. Most EPOS respondents preferred physiotherapy with reconstruction if symptomatic.
- Overall, 60% recommended early ACLR at age 8 and 79% at age 13. In 2002 the figures were 16% and 34%.
- In a 2016 EPOS/POSNA survey, epiphyseal tunnels were most popular for an 8-year-old (43% tibial, 49% femoral). Transphyseal tunnels dominated at 13 years (85% tibial, 63% femoral). [Accadbled 2019]
- Small tunnels. Under 9 mm. Volumetric physeal injury rises about 1.1% per 1 mm of tunnel diameter. [Kercher 2009, via Al-Hadithy 2013]
- In 237 patients (aged 5.7 to 15.6) at a mean 6.2 years: Pedi-IKDC 93, revision 5.8%, arthrofibrosis 2.1%, septic arthritis 0.4%. No growth disturbance was reported.
- Pre-operative MRI plus height, weight, age and sex predicted graft diameter within 1 mm in 98% of under-18s. [Partan 2021]
- Growth disturbance is rare (about 2%) but serious, and it is probably under-reported. [Ardern 2018; Accadbled 2019]
- By technique: a meta-analysis of 55 studies found growth disturbance in 5.9% after physeal-sparing vs 1.9% after transphyseal reconstruction. [Frosch 2010] A later systematic review found similar rates between the two. [Pierce 2017]
- Survey data: 5.5% of EPOS/POSNA respondents reported clinically relevant disturbance (LLD over 1 cm or axial deviation over 5 degrees), more often femoral (33 vs 22 cases). [Accadbled 2019]
- Only 54% of surveyed surgeons took pre-operative long-leg films, and 56% followed patients to maturity. Close this gap in your own practice.
- Meniscal tears occur in up to 64% of paediatric ACL injuries. Lateral tears are linked with acute injury, medial tears with chronic instability. [Al-Hadithy 2013]
- STABILITY trial (RCT, n = 618, ages 14 to 25): hamstring ACLR with modified Lemaire LET reduced graft rupture compared with ACLR alone (4% vs 11% at 2 years). Patients were selected as high risk. [Getgood 2020]
- Full active extension, active flexion at least 120 degrees, little or no effusion, holds terminal extension in single-leg stance. Adolescents: 90% strength LSI.
- Full range, hop LSI 80% with good landing, jogs 10 minutes with good form and no effusion. Adolescents: 80% strength LSI.
- Hop LSI over 90% with good quality, sport-specific training without pain or effusion, confident, understands high-risk positions, psychologically ready. Adolescents: 90% strength LSI.
- Most children return to sport, but second ACL injury is common: about 13% graft rupture and 14% contralateral rupture in patients aged 6 to 19. [Kay 2018, via Ardern 2018]
- Over 90% of children and adolescents return to sport after ACLR, and 79% to their pre-injury level. [Kay 2018]
- In under-25s returning to pivoting sport, about 1 in 4 sustain a new ACL injury (pooled ipsilateral about 10%, contralateral about 12%). [Wiggins 2016]
- About 2% (see above)
- 0.19% with autograft (adult and mixed data)
- The evidence base is weak: a 2012 systematic review found 31 studies (966 children), none randomised and 94% retrospective. [Moksnes 2012] Little has changed since.
- 25% response rate. Only 29% of treating respondents did over 10 cases a year. Pubescent percentages in the abstract and the figure do not match, so check the figure.

### https://www.childrensknee.com/trainees/osteochondritis-dissecans/
- Consider X-raying the other knee. Bilateral disease occurs in up to 30%, and many contralateral lesions are asymptomatic.
- Stable lesions with open physes: non-operative care first, for at least 3 to 6 months. About 50% to 67% heal.
- Bilateral: 2.7% to 30% (typically 14% to 30%). Up to 40% of bilateral cases are asymptomatic on the second side. No side preference.
- The classic site is the lateral aspect of the medial femoral condyle. [Hefti 1999, multicentre series; figures as quoted in Masquijo 2019, which sum to over 100%]
- 77% (lateral aspect 51%, central 19%, medial 7%)
- The largest prospective cohort so far: 1,004 knees in 903 patients from 17 US centres. 68.9% were male, median age 13.1 years (range 6.3 to 25.4). [Nissen 2022]
- Trochlear lesions were far more common than in older series (9.5% vs 1%).
- 68.1% played more than one sport. The main sports were basketball for boys (27.3%) and soccer for girls (27.6%).
- Initial treatment was surgical in 55.4% and activity restriction in 44.0%.
- At surgery, 48.1% of lesions were judged stable.
- Monozygotic twin cases. Positive family history in 14%. Familial forms with short stature and multiple lesions. Candidate genes in cartilage turnover.
- Sensitivity close to 100% for detecting JOCD.
- Poor at predicting instability in children. Specificity for fragment instability was 15% in one study. [Heywood 2011] MRI and arthroscopic morphology disagreed in 59.6% of femoral condyle lesions in another. [Roßbach 2016]
- Closed physes: primary signs were 100% sensitive and specific against arthroscopy.
- Open physes: primary signs were 100% sensitive but only 11% specific. Specificity reached 100% with the secondary criteria.
- Age: instability was found in 3% of patients under 13 (2 of 71), but in all patients over 17 (7 of 7). [Siegall, via Accadbled 2023]
- Non-operative care is first line for stable JOCD. About 50% to 67% of lesions heal within 6 to 12 months. [Masquijo 2019] Most authors give at least 3 to 6 months before considering surgery. No regimen has been shown to be better than another; AAOS 2010 could not recommend any specific one.
- At 6 months, 31 of 47 lesions (66%) were progressing to healing and pain-free.
- Healing rates vary widely. In a 2025 review of 13 studies (710 patients, 783 knees, ages 8 to 18), non-operative healing ranged from 40.3% to 87.5%. [Muchintala 2025]
- ROCK prospective cohort, machine-learning analysis. In the subset analysed, 24 of 64 patients (37.5%) healed without surgery. [ROCK Group 2024]
- Wider lesions, relative to condylar width, were less likely to heal (OR 1.41 per 1% increase).
- The model predicted healing with an AUC of 0.89 and 83.3% accuracy. It has not been validated externally.
- Return to sport. Among lesions that healed without surgery, 84.7% to 100% returned to sport. [Muchintala 2025]
- Needs fluoroscopy and radiation. K-wire breached the joint surface in 22% in the ROCK RCT. Lesion can be hard to see on the lateral view.
- In the review's summary of 17 level IV series (1981 to 2015), healing ranged from 70.6% to 100%. Where reported, mean time to radiographic healing was 3.4 to 11.8 months. No complications were reported in any series that recorded them.
- 9 of 40 (22%), no clinical effect
- Smart Nail (PLA) fixation in 24 unstable lesions: 22 (91.7%) good to excellent, 2 needed reoperation. [Tabaddor 2010] Bioabsorbable pins in a Japanese series: 97% radiographic healing at 3.3 years. [Adachi 2015]
- Does physeal status matter after fixation? In 87 unstable lesions fixed at one centre, 76% healed at 2 years or more. Healing was similar with open and closed physes (RR 0.68, 95% CI 0.29 to 1.72). Lateral femoral condyle location independently predicted failure (HR 4.25). [Wu 2018]
- 76.5% to 78% (87% to 100% at any level)
- Return took 6.5 to 9.7 months. Revision was more frequent after arthroscopic than open fixation (40% vs 5.9%). Previous surgery predicted worse outcomes.
- RCT vs OATS (n = 50, age 12 to 18): failure 41% vs 0%, return to pre-injury sport 14% vs 81% at 4.2 years [Gudas 2009]
- 96% good to excellent, 96% back to high-impact sport [Mithöfer 2005]. Systematic review of 115 adolescents: about 40% outcome score improvement, graft hypertrophy 7%. [DiBartola 2016]
- Long-term Swedish ACI data (median follow-up 19 years) showed graft failure in 43.3% of OCD lesions at 10 years, compared with 19.1% for traumatic cartilage lesions. [via Crawford 2026] Take this into account when counselling about ACI for OCD.
- 100%, 77.8% to 100% at the same level
- 46% to 100% at the previous level, by procedure

### https://www.childrensknee.com/trainees/meniscus-injury/
- Repair failure ranges from 0% to 42% across series, about 9% to 17% in larger cohorts and pooled data. Risk is highest in the first year and with complex and bucket-handle tears. Failure is often partial.
- Peripheral 10% to 30% (adult pattern)
- 63% male. Only 38% isolated tears. ACL rupture in 46% (50% of males, 40% of females). 53% repaired, 91% of those all-inside. 25% discoid.
- Injury rate 5.1 per 100,000. Higher in matches than practice. 68% male, but girls higher in sex-comparable sports such as soccer. ACL injury in 36.9%.
- 68.9% had concurrent ACL surgery. Boys had more lateral repairs (54.3% vs 40.9%), girls more medial (41.4% vs 32.1%). Higher BMI linked with complex and radial lateral tears.
- Over 80% of tears in normal menisci follow high-intensity sport. They are rare under age 10. [Geffroy 2021]
- Most common traumatic tear. Up to 80% in stable knees.
- Found in 23% of paediatric ACL reconstructions. Often missed on MRI and anterior arthroscopy.
- Most common pattern in one series (28%), then vertical (16%) [Shieh 2016, via Asokan 2023]
- Key diagnostic accuracy data for children (Kocher 2001) are summarised on the ACL trainee page: MRI sensitivity 79% and specificity 92% for medial tears, and 67% and 83% for lateral tears.
- Riboh 2016: 36 adolescents at 2 years. Improved function. Meniscal reoperation 6%.
- Meniscal tears occur with 47% to 61% of paediatric ACL tears, mainly posterior vertical tears. [Geffroy 2021]
- In pooled repair series, tears with ACL injury were 42% medial, 37% lateral and 21% both. [Liechti 2019]
- Ramp lesions occur in 23% of paediatric ACL reconstructions. Look for them systematically through the notch.
- 52% (158 of 301)
- 52 of 301 (17.3%), mean 16.6 months
- 83 (9%) reoperated, mean 23.3 months
- 36% reinjury, highest with medial tear plus ACL injury. Revision surgery 11% of females, 8% of males.
- Complex horizontal and radial tears heal less well (18% to 65%) than vertical tears (80%). [Krych 2008; Hagmeijer 2019]
- Re-tear 0% to 42% at 22 to 211 months (93 failures). Post-operative Lysholm 85 to 96, IKDC up 24 to 42 points. One level II, one level III and 11 level IV studies.
- See epidemiology: sex, age and BMI differences in tear pattern. 68.9% with ACL surgery.
- Overall complications 12.6% (grade III 5.7%). Stiffness 4.0%, failed repair 2.3%, persistent pain or mechanical symptoms 2.1%. Isolated repairs had the most failures (6.4%). Higher risk with posterior horn medial and longitudinal lateral tears.
- Complications 19.2% (grade II 7.2%, grade III 12.0%). Failed repair 9.2%. More complications in females, medial posterior horn and body tears, lateral oblique (parrot-beak) tears, and with either locked-in-extension or unrestricted range of motion.
- Post-traumatic OA at 10 years 2.3% after meniscectomy vs 1.5% after repair (from billing codes). Risk factors: a later motion-restoring procedure (HR 5 to 6), age 12 or under and obesity (meniscectomy), depression (repair).
- Both 2026 studies were checked against their published abstracts. Hiredesai relies on billing codes, which under-detect early osteoarthritis, and its abstract gives the meniscectomy rate as both 2.3% and 2.2%.
- Complications after repair are more common than older series suggested (12% to 19% in recent registries). Stiffness is the main one.
- Database data show a low but lower rate of post-traumatic osteoarthritis after repair than after meniscectomy at 10 years (1.5% vs 2.3%). Stiffness needing further surgery was the strongest risk factor after either.

### https://www.childrensknee.com/trainees/discoid-meniscus/
- DLM is the most common congenital meniscal anomaly: 3% to 5% in Western and 10% to 15% in Asian populations.
- Bilateral rates vary by method: 15% to 25% clinically, but 79% to 97% on contralateral MRI or arthroscopy in Asian series.
- 3% to 5% in the USA. 10.6% Korea, 13% Japan (10% to 15% in Asian populations). Range 0.4% to 17%.
- 15% to 25% (clinical series). 79% to 97% on MRI or arthroscopy of the contralateral knee in symptomatic Asian patients. 89.5% in one arthroscopic series, 84.2% of identical shape.
- 25% of 880 children having arthroscopy had a discoid meniscus
- Covers up to 80% of the plateau. Stable.
- Peripheral rim instability occurred in about 28% of symptomatic DLMs, in both complete and incomplete types, anterior or posterior. Good proposed: complete or incomplete, then stable or unstable (anterior or posterior), then tear present or absent.
- In 76 MRIs, shift types were 43% but had more peripheral tears and were repaired more often. A thick, high-inserting Wrisberg ligament correlates with posterocentral shift. Posterolateral corner loss is hard to salvage and often ends in subtotal meniscectomy.
- W0 normal. W1 incomplete (under 90% of plateau). W2 near complete or complete (90% or more).
- In the video set, posterior instability (29%) was more common than anterior (19%). Horizontal tears were the commonest retained tear (25%).
- McMurray (98% specific for meniscal injury in general), Apley and Thessaly tests. Children may find these hard.
- Clinical examination detected DLM with 88.9% sensitivity, compared with 39.8% for MRI, in one study. [Kocher 2001, via Kim 2020; Tapasvi 2021] Overall clinical sensitivity ranges from 29% to 93% across studies.
- Higher BMI, female sex, symptoms for over 6 months and high activity level. Symptoms over 6 months plus extension block had the best sensitivity (71.4%) and specificity (75%). Pain from a tear lasting more than 6 months doubles the risk of associated cartilage lesions. [Tapasvi 2021; Saavedra 2020]
- In children aged 10 to 16, these signs had a positive predictive value of 76.2% (sensitivity 65.3%, specificity 79.6%). [Ha 2017, via Saavedra 2020]
- Meniscal width over 15 mm, or minimum meniscal width to maximum tibial width ratio over 20%
- Lateral meniscus covering over 80% of the lateral plateau
- MRI sensitivity and specificity were lower under 12 (61.7% and 90.2%) than at 12 to 16 (78.2% and 95.5%), for intra-articular knee disorders in general. [Kocher 2001, via Saavedra 2020]
- 10.1 years. 94% good or excellent (Ikeuchi). Lysholm 74.9 to 97.6. Radiographic degeneration 23% (A), 39% (B), 88% (C).
- 10 years. 64% good or excellent. Reoperation 32.9%. Degeneration on X-ray 54%.
- Lee 2017: Ikeuchi good or excellent 72.3% to 94%, IKDC normal or nearly normal 76.5% to 94.3%, regardless of procedure. Mild joint space narrowing common, advanced degeneration absent.
- Lee 2019 meta-analysis (partial vs total): similar clinical outcomes. Normal or mild cartilage in 87.4% vs 55.6% (OR 9.08).
- Short vs long term: excellent Ikeuchi results with partial meniscectomy were 75.3% under 4 years, but 53.6% at 4 years or more, compared with 38.2% after total meniscectomy at that point.
- 15% to 25% in clinical series, but 79% to 97% when the other knee is imaged or scoped (mostly Asian cohorts)
- Commissioned ISAKOS review with a balanced view. Notes repair has not been proven to improve results. Its abstract states over 80% bilateral, which applies to imaged Asian cohorts only.

### https://www.childrensknee.com/trainees/tibial-spine-fracture/
- Get an MRI. Associated injuries are common (meniscus 32% to 59%, entrapment up to 65% in type III). MRI changed the grade in 32.5% of cases.
- Screws and sutures give similar clinical results. Screws usually need removal (62.9% in one comparative series).
- Start motion within 4 weeks and avoid a cast after fixation. Arthrofibrosis (about 11%) is the most common complication.
- Warn about later ACL tear: 21.7% after operative treatment at a median of 3 years.
- 2% to 5% of children with a knee effusion. About 14% of ACL injuries. [Johnstone 2025]
- More males (66.4% in the meta-analysis). The male excess appears only after age 10. Peak 13 to 14 in boys, 11 to 12 in girls. [DeFrancesco 2021]
- In the original series, MRI grading changed the grade in 32.5% of cases compared with Meyers-McKeever, changing the treatment recommendation. Interrater reliability among the Tibial Spine Research Interest Group has also been tested. [Ellis 2021]
- About a third of children have an associated injury. In the meta-analysis, 427 of 1,338 patients (31.9%) did: meniscal injury in 71% of these, ACL tear 11%, entrapment 11%, chondral 3%, collateral ligament injuries in the rest. Up to 69% has been reported in individual series.
- 32% to 59%, rising with fracture type
- 37% of 54 patients. 90% lateral. Most often posterior horn longitudinal tears, then anterior root detachment of the lateral meniscus (a functional meniscectomy, so reattach it).
- Anterior horn of the medial meniscus, intermeniscal ligament or anterior horn of the lateral meniscus. 26% of type II and up to 65% of type III. Seen even in type I.
- About 20% have some ACL injury (oedema to tear). Concomitant ACL injury up to 12% to 19%, more in older children. 20% of those later needed ACL reconstruction.
- Cartilage injury 7%, loose body 4% (58 patients, ages 5 to 18)
- 21.0% (61 of 290)
- 42.3% (33 of 78), P < .001
- OR 2.8 (95% CI 1.6 to 5.0)
- OR 5.8 (95% CI 1.6 to 20.8)
- OR 3.8 (95% CI 1.1 to 14.3)
- Analgesia. Aspirate the haemarthrosis and inject intra-articular local anaesthetic (for example ropivacaine 10 ml 0.75%). Supine on a radiolucent table.
- Drawbacks: anterior impingement, cartilage damage and a high removal rate. Up to 66% had a second operation in one series. [Callanan 2019]
- Starting motion within 4 weeks of treatment: arthrofibrosis 0% vs 36%, and full clearance at 103 vs 218 days. Immobilisation beyond 4 weeks gave 12 times higher odds of arthrofibrosis. [Patel 2012]
- 4 to 6 months. Healed fracture, full motion, strength within 90% of the other leg, functional tests.
- 13 of 1,683 (0.7%), mostly type III treated non-operatively
- 0% vs 1.7%, NS
- 190 of 1,700 (11.2%)
- 8.6% vs 18.9%, NS
- 45.3% vs 27.5%, NS (5 studies)
- 3.8% vs 12.3%, RR 2.45, P < .001
- 45.3% vs 23.2%, NS
- 17.1% vs 22.6%, NS
- 63 of 1,476 (4.3%)
- 28.9% vs 9.2%, RR 3.7, P = .008
- ORIF vs ARIF: no significant difference in arthrofibrosis (15.9% vs 21.0%), ROM loss or secondary ACL injury.
- 10% to 29% after surgery. In a 10-centre study of 249 children, 23.3% developed arthrofibrosis and 7.6% needed manipulation. Independent risk factors: concomitant ACL injury (OR 20.0), non-sport trauma (OR 3.8), post-operative cast (OR 2.4), age under 10 (OR 2.2). [Bram 2020] Surgery over 2 to 2.5 hours also adds risk. Fixation method and approach are not risk factors.
- Stiffness 19.4% and laxity 11.1% (systematic review). [Zhang 2021]
- Positive Lachman or anterior drawer in 20% to 60%, often up to 5 mm. Pivot shift positive in 8% to 40%. Laxity in up to 70% of displaced fractures treated non-operatively vs 14% treated surgically. Usually well tolerated. Pivot shift may predict function better.
- 21.7% at a minimum of 2 years after operative treatment (median 36.4 months, n = 385), more after type III and IV. [O'Donnell 2021] ACL reconstruction for laxity or new injury in nearly 20%.
- Under 2%, mostly non-operative or poorly reduced fractures, or entrapment. Presents with pain, extension loss and instability.
- After transphyseal screws, and one case of overgrowth after suture fixation. Leg-length discrepancy in 6 of 420 (1.4%) after ARIF in one study.
- Expert narrative review. Its quoted later-ACL-tear rate (21.7%) applies to operatively treated fractures only. One senior author reports Arthrex consultancy and royalties.
- Residual anterior laxity of 13% to 43% is reported, and most patients are asymptomatic. Consider ACL reconstruction after fixation for:
- The slides also quote a 10.6% ipsilateral ACL tear rate and 21% additional procedures at 5 years. Their source (Mayer 2019) could not be verified, so those figures are not used elsewhere on this page.

### https://www.childrensknee.com/trainees/patellar-dislocation/
- Incidence peaks at 10 to 17 years. Up to 60% to 70% of acute dislocations are sports related. [Sinikumpu 2025]
- Up to 90% of children with LPD have abnormal bony anatomy. Trochlear dysplasia, patella alta and a raised TT-TG are the key factors. [Sinikumpu 2025]
- After a first dislocation, 30% to 40% develop chronic instability. After three or more, 80% to 90% remain unstable despite physiotherapy. [Sinikumpu 2025]
- Up to 60% to 70% of acute LPD is sports related. [Sinikumpu 2025]
- A family history is reported in 9% to over 50%, depending on population and sampling. [Khormaee 2015]
- Patella alta delays engagement. Trochlear dysplasia removes the lateral wall. Up to 96% of patients with patellar dislocation had some trochlear dysplasia in one series. [Dejour 1994, cited in Khormaee 2015]
- About 50% of medial restraint
- 80% to 90% remain unstable despite physiotherapy. [Sinikumpu 2025]
- Recurrence 69%, against 38.4% overall in the same cohort. [Lewallen 2013, cited in Khormaee 2015]
- Typical mechanism: internal rotation of the femur on a planted foot with quadriceps contraction. About 10% follow a direct blow to the medial patella. [Khormaee 2015]
- Moving patellar apprehension test. Sensitivity 100%, specificity 88.4%. [Ahmad 2009, cited in Khormaee 2015]
- Use TT-PCL if no groove. About 10% of knees without dislocation exceed 15 mm. [Dickens 2014, cited in Sinikumpu 2025; Balcarek 2011, cited in Khormaee 2015]
- Cartilage injury, from fissuring to full-thickness defects, may occur in up to 95% of dislocations. [Nomura 2003, cited in Khormaee 2015]
- 38.4%; 69% with immature physes and trochlear dysplasia
- A systematic review, not specific to children, reported complications in 26%: patellar fracture, recurrent instability, flexion loss and pain. [Shah 2012, cited in Khormaee 2015]
- Galeazzi semitendinosus tenodesis, Roux-Goldthwait and the "3-in-1" procedure were used in children. After Galeazzi tenodesis, 41% had IKDC scores under 70 and 35% needed further surgery at a mean 70 months. [Grannatt 2012, cited in Khormaee 2015]
- Recurrence after a first dislocation ranges from 7% to 71% across trials (Table above), against the 30% to 40% summary in the later review. Populations, follow-up and definitions differ widely, and several trials include adults.
- The 26% complication rate for MPFL reconstruction comes from a systematic review not limited to children.
