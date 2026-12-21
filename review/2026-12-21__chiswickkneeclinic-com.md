> Working file for F-0047, by sub-agents of cl-2.f-0047.conductor, 21 Dec 2026. Content review only: medical statements are listed for the surgeon to check, not judged. Names of private people replaced with [the surgeon]. Proposals only.

# Content review: chiswickkneeclinic.com

Reviewed 21 December 2026 from the live site (served by GitHub Pages, `site-version` meta `v0.2.3`, Last-Modified header 2 November 2026). Every finding quotes the page text exactly. Nothing was submitted and no one was contacted. The appointment form was read in the page source only.

Method in brief: fetched the home page, robots.txt, sitemap.xml and every internal page linked from the nav and footer (there are only four pages in total); extracted text and headings with Python; checked status codes of all internal links and assets and all 17 distinct external links; computed reading scores with a simple syllable estimator; computed colour contrast from the CSS variables.

---

## 1. Site map

The site is a single long landing page plus three legal pages. The nav and footer links are mostly in-page anchors (`#treat`, `#about`, `#book` and so on) or links out to three sister sites.

| URL | Title | Purpose |
|---|---|---|
| https://chiswickkneeclinic.com/ | Chiswick Knee Clinic \| Knee Specialist & Knee Surgeon in Chiswick, W4 | The whole clinic site on one page: hero, trust strip, about, the surgeon, conditions treated, children's knees, appointment form, FAQ, three locations, sister sites, footer. |
| https://chiswickkneeclinic.com/privacy-policy.html | Privacy Policy \| Chiswick Knee Clinic | Privacy notice (marked as a draft template, see Issue 2). `noindex`. |
| https://chiswickkneeclinic.com/terms-and-conditions.html | Terms & Conditions \| Chiswick Knee Clinic | Website and appointment terms (draft template). `noindex`. |
| https://chiswickkneeclinic.com/cookie-policy.html | Cookie Policy \| Chiswick Knee Clinic | Cookie notice (draft template). `noindex`. |
| https://chiswickkneeclinic.com/robots.txt | n/a | `User-agent: * / Allow: /`, points to the sitemap. Fine. |
| https://chiswickkneeclinic.com/sitemap.xml | n/a | Lists only `https://chiswickkneeclinic.com/`. Correct for a one-page site with `noindex` legal pages. |

Sections of the home page (anchors): `#about`, `#surgeon`, `#treat`, `#children`, `#book`, `#faq`, `#locations`, `#contact` (footer).

Nav links that leave the site: "Treatments" goes to [the surgeon's own site] and "Patient resources" goes to https://www.sportshealing.com/know-your-knee/, while the footer links with the same names stay on the page (`#treat`, `#faq`). See Issue 8.

---

## 2. What the site offers and who it serves

**Offer.** A consultant-led knee clinic in Chiswick, part of a group of sites:

- "Chiswick Knee Clinic: specialist knee care in W4" (H1); "Harley Street care, now on your doorstep."
- Conditions (section "Holistic knee care, personally tailored"): "Ligament & ACL injuries", "Cartilage & meniscus", "Arthritis & joint care".
- Treatments named: "Evidence-based options, from non-surgical care to surgery when it's right."; "Help for knee osteoarthritis, whether that means injections, physiotherapy or surgery."; "Priority access to MRI and diagnostics, with results explained clearly."
- After-care: "A recovery plan built around your knee, supported by the Omknee Health range at home." and "Take home the Omknee Health range , recovery supplements, wound care and waterproof covers".
- Three sites: "Chiswick Outpatients & Diagnostics ... Bond House, 347-353 Chiswick High Road, London W4 4HS", "Platinum Medical Centre, The Wellington Hospital, 15-17 Lodge Road, London NW8 7JA", "75 Harley Street, London W1G 8QL".
- Payment: "Both. If you're insured, check your policy and bring your authorisation number ... Self-pay patients are just as welcome".

**Who it serves.**

- Adults in West London: "It’s why patients across West London choose our knee clinic in Chiswick over travelling into town."
- Athletes: "Former professional cricketer, with real insight into getting athletes back to sport safely"; meta description: "treats sports injuries, ACL, meniscus & arthritis".
- Children and parents: section "Knee care for children and young athletes": "[the surgeon] sees children from age 8 at our Chiswick clinic, and plans your child's care around how much growing they have left." with a "When to get your child's knee checked" checklist and "Book a consultation for your child".
- Self-referrers and insured patients: "No. You're welcome to book a self-referred consultation."
- Referrers (GPs, physiotherapists): **not addressed**. There is no referral route, referral email or information for clinicians.

**Relationship to childrensknee.com.** The Chiswick site does **not** link to childrensknee.com anywhere. That site is live (https://childrensknee.com/ redirects to https://www.childrensknee.com/, title "Home | Children's Knee Conditions | OmKneeHealth London"). Its home page does not mention Chiswick. The Chiswick children's section is self-contained and links out only to the booking form and phone number. The group the site does present is "The Chiswick Knee Clinic is part of the SportsHealing family", with three steps: "Step 1 · Understand" (sportshealing.com), "Step 2 · Treat" ([the surgeon's own site]), "Step 3 · Recover" (omkneehealth.com).

---

## 3. Strengths

1. **Phone-first design.** The viewport meta is set (`width=device-width, initial-scale=1.0`), the layout collapses to one column below 900px, and a fixed bottom bar appears on phones with "Call us" and "Book appointment" (`<nav class="mbar" aria-label="Call or book">`). The CSS even fixes a sideways-scroll bug at 320px ("the whole page scrolled sideways at 320. Shrink the lock-up rather than let it set the page width.").
2. **The phone number is everywhere.** `tel:+442074835160` is linked 10 times, and the opening hours are in the top bar ("Mon-Fri 8:00-17:30").
3. **A genuinely good children's section.** It explains jargon as it goes ("the growth plates, the soft growing areas near the ends of the bones"; "A discoid meniscus is an unusually shaped cartilage pad"; "knock knees (genu valgum)") and gives parents clear red flags: "the knee swells up within a few hours", "your child cannot put weight on the leg", plus a safety net: "Seek urgent advice from your GP or emergency department if your child's foot is cold, pale or numb, or if the pain is severe and getting worse." It scores the best reading ease of any content section (78.9, see Issue 5).
4. **Honest, useful FAQ on money and referral.** "No. You're welcome to book a self-referred consultation." and "you'll get a clear written quote for the consultation, any imaging and any treatment before anything goes ahead."
5. **Non-surgical care is put first.** "A lot of knee problems are best handled without surgery, using physiotherapy, targeted injections and activity advice. We only recommend surgery when it's genuinely the right call."
6. **Accessibility basics are sound.** `<html lang="en-GB">`; every content image has an alt (the portrait: "[the surgeon], consultant knee surgeon at the Chiswick Knee Clinic"; decorative monograms use `alt=""`); form fields all have `<label for>`; the menu button has `aria-label="Open menu"` and `aria-expanded`; FAQ uses `<details>`; motion is switched off for `prefers-reduced-motion`; a visible focus outline is set. Colour contrast passes WCAG AA on every pair I checked: body text on cream 7.2:1, gold link text on cream 5.2:1, gold links on the blue trust strip 4.64:1, footer small print 5.65:1.
7. **Privacy-respecting maps.** Google Maps only loads on a tap, with a warning: "Show mapLoads Google Maps, which may set cookies".
8. **Good technical SEO.** Canonical URL, Open Graph title/description/image/locale, and rich schema.org data (MedicalClinic, Physician, FAQPage with all seven questions). All internal links and assets return 200; http and www both redirect to the https apex.

---

## 4. Issues, ranked by impact on a patient using a phone

### Issue 1 (critical). The appointment form cannot work: its key is a placeholder

URL: https://chiswickkneeclinic.com/#book

The form posts to a third-party form service, but the key in the page source is still the setup placeholder:

```
<!-- SETUP: create a free key at web3forms.com registered to ...,
     then paste it below. Submissions then email automatically to that address. -->
<input type="hidden" name="access_key" value="REPLACE_WITH_WEB3FORMS_ACCESS_KEY">
```

The form service rejects requests without a valid key, so every submission should fall into the page's own error branch: "Sorry, something went wrong sending your request. Please call us on 020 7483 5160 and we will book you in." (I did not submit the form, by instruction; this conclusion is from the source.) The page promises the opposite: "Fill in a few details and our patient team will get back to you to confirm a time." The form is the target of seven "Book appointment" / "Book a consultation" buttons, including the phone bottom bar, so this is the main conversion path. A patient who fills in their name, date of birth and knee history on a phone and then gets an error is likely to give up.

**Fix:** create the account and paste the real key, then send one test request and confirm it arrives. Until then, point every "Book" button at `tel:` or hide the form and show the phone number and email.

### Issue 2 (high). All three legal pages are published as unfinished drafts

- https://chiswickkneeclinic.com/privacy-policy.html: "Last updated: [DATE]"; "Template for review. This is a working draft to get you started. Before it goes live, have it checked by a data protection professional and fill in every item marked [in gold]"; "We keep enquiry information for [retention period, for example 12 months] ... [state the retention period you apply]".
- https://chiswickkneeclinic.com/terms-and-conditions.html: "Last updated: [DATE]"; "Template for review. This is a working draft. Have it checked by a solicitor before it goes live"; "[Set out your consultation fees, self pay options and accepted insurers here.]"; "[State your cancellation notice period and any charge for late cancellations or missed appointments.]"
- https://chiswickkneeclinic.com/cookie-policy.html: "Last updated: [DATE]"; "Template for review. This is a working draft."; "[Name your analytics provider, for example Google Analytics, and its cookies.]"; "You can accept or reject non essential cookies through our cookie banner [if you use a consent tool, name it here]." The site has no cookie banner and loads no analytics script, so this text describes things that do not exist.

The form asks for health information and links to the privacy policy for consent ("in line with the privacy policy"), so a draft privacy notice undermines that consent. It also looks unfinished to any patient who checks.

**Fix:** complete and have the policies reviewed, remove the "Template for review" boxes and every square-bracket placeholder, add real dates, and make the cookie policy match what the site actually does (no analytics, maps on request, no banner needed if nothing non-essential loads without a tap).

### Issue 3 (high). The surgeon's profile link is broken in three places

[the surgeon's own site] returns **404** (checked twice, with and without a trailing slash). It is linked from the home page as "read his full profile and results", "Read [the surgeon] full profile" and, in the FAQ, "Read his full profile and judge for yourself." That FAQ answer asks the patient to judge the surgeon by this page, and it leads nowhere. The surgeon's own site links to [the surgeon's own site] which returns 200.

**Fix:** change all three links to `[the surgeon's own site]`. Other external links all work (the three other [the surgeon's own site] links redirect once to a new URL; update them to the final URLs to avoid relying on redirects). LinkedIn returned 429 (rate-limited), so it could not be checked.

### Issue 4 (high). Visible placeholder images and draft markers

- About section, https://chiswickkneeclinic.com/#about: a grey box with an icon and the label "Clinic photography" where a photo should be. On phones this box is moved above the text (`.about .media{height:340px;order:-1}`), so it is a 340px placeholder at the top of the section.
- Hero: three placeholder tiles labelled "Consultation", "Imaging", "Recovery" (`<div class="collage reveal" aria-hidden="true">`), 380px tall on phones.
- CSS comment in the source: "Fonts below ... are representative stand-ins ... Swap for the confirmed theme families before launch."

**Fix:** replace with real, consented photographs of the Chiswick clinic (with alt text describing them), or remove the boxes so the text leads on phones.

### Issue 5 (medium). Reading level is fine overall but the most important sections are harder than they need to be

Scores computed on body text only (nav, form, footer and SVGs removed; lines under three words dropped; headings and list items counted as sentences, which flatters the scores a little). Flesch Reading Ease: higher is easier, 60 to 70 is plain English. Flesch-Kincaid: UK school year is roughly grade plus one.

| Page or section (all on the home page unless stated) | Words | Avg words per sentence | Reading Ease | FK grade | % words of 3+ syllables |
|---|---|---|---|---|---|
| Surgeon (`#surgeon`) | 205 | 12.1 | **43.1** | **10.2** | 22.0 |
| Conditions (`#treat`) | 117 | 7.8 | **50.0** | 8.2 | 24.8 |
| About (`#about`) | 83 | 10.4 | 58.7 | 7.6 | 18.1 |
| FAQ (`#faq`) | 304 | 10.1 | 61.9 | 7.1 | 16.8 |
| Hero, trust strip and "One team" sections | 153 | 9.0 | 65.5 | 6.4 | 17.0 |
| Children (`#children`) | 263 | 11.0 | 78.9 | 5.0 | 8.7 |
| Locations (`#locations`) | 103 | 5.7 | 78.6 | 3.7 | 8.7 |
| **Home page, all body text** | 1265 | 9.5 | **64.1** | **6.7** | 15.8 |
| Privacy policy | 763 | 14.4 | 60.3 | 8.4 | 14.4 |
| Terms and conditions | 691 | 13.3 | 66.4 | 7.3 | 12.0 |
| Cookie policy | 393 | 10.9 | 74.6 | 5.6 | 8.9 |

The site has only four pages, so the home page is broken into its sections to give the 6 to 8 measurements asked for.

Jargon-heavy sentences (all on https://chiswickkneeclinic.com/):

- "Consultant Orthopaedic Surgeon · Clinical Reader (Associate Professor) in knee & trauma surgery, Imperial College London"
- "PhD in knee-ligament research at Imperial College London; trained at Oxford and St Mary's; FRCS (Tr&Orth), MA (Oxon)"
- "Executive member & Trustee, British Association for Surgery of the Knee; former President, RSM Orthopaedics Section"
- Badge row under the portrait, which reads run together for a screen reader: "Imperial College LondonFRCS (Tr&Orth)PhDMA (Oxon)"
- "ACL tears, collateral ligament injuries and instability, assessed with a clear plan to get you moving again." ("ACL" is never spelt out on the page.)
- "Meniscal tears and cartilage damage, treated to save as much of your natural knee as possible."
- "Look for a fellowship-trained consultant with a strong academic record and real outcomes in your specific problem." ("fellowship-trained" is not explained, and the page does not say whether the surgeon is.)
- "If you're insured, check your policy and bring your authorisation number"

**Fix:** in the conditions section, say what each condition feels like in everyday words before naming it (see section 6). In the surgeon section, keep one plain-English line ("a senior knee surgeon and researcher at Imperial College London who has operated on knees for X years") and move the post-nominals to a smaller credentials list; spell out "ACL (anterior cruciate ligament)" once.

### Issue 6 (medium). Missing content a patient needs before booking

Checked against the page text:

- **Fees:** none given. "Call 020 7483 5160 for current fees." The terms page still has "[Set out your consultation fees, self pay options and accepted insurers here.]" Fix: publish the self-pay consultation fee (or a range) and list accepted insurers.
- **What to expect at the first appointment:** not covered (length, what to bring, whether to wear shorts, whether a scan may happen the same day). Only "Often the consultation itself is enough to reach a diagnosis." Fix: add a short "Your first visit" block.
- **Waiting time:** "How quickly can I be seen? We aim to see you quickly. Send us your availability and we'll get you booked in." This answers nothing. Fix: give a typical wait (for example "usually within X working days") if true.
- **Which days the surgeon is in Chiswick versus Harley Street or the Wellington:** not stated, yet the hero promises "Harley Street care, now on your doorstep."
- **Getting there:** no parking, step-free access, nearest station or bus information for any of the three sites.
- **After-care:** only generic lines ("You leave with a personalised rehabilitation plan") and product promotion. No recovery timelines or what happens after surgery.
- **Red flags for adults:** the excellent urgent-care advice exists only for children.
- **Referrers:** no route or contact for GPs and physiotherapists.
- **Regulatory reassurance:** no CQC or GMC registration details on the page.
- **Hours inconsistency:** top bar says "Mon-Fri 8:00-17:30"; footer adds "Saturday: by appointment only"; the structured data lists Monday to Friday only. Fix: make all three match.

### Issue 7 (medium). Contradiction between the form and the privacy policy

Form note at https://chiswickkneeclinic.com/#book: "Your details go straight to our patient team. We never share them with third parties." Privacy policy at https://chiswickkneeclinic.com/privacy-policy.html: "trusted service providers who process information on our behalf, such as our website form provider and our appointment booking system", and "the hospitals and diagnostic centres where you are seen (including HCA UK sites)". The form itself sends data to an external form service.

**Fix:** change the form note to something accurate, for example "We use your details only to arrange your appointment. We do not sell them or use them for marketing."

### Issue 8 (medium). Brand and navigation are confusing

- Four brand names compete: "Chiswick Knee Clinic", "SportsHealing" (logo, hero badge "SportsHealing · Harley Street", section label "Why SportsHealing"), "Omknee Health" (promoted four times) and the surgeon's own site. Footer: "SportsHealing Harley Street, now at Chiswick Knee Clinic." A first-time patient may not know which organisation they are booking with.
- Nav "Treatments" leaves the site (to [the surgeon's own site]) while footer "Treatments" stays on the page; nav "Patient resources" goes to sportshealing.com while footer "Patient resources" goes to the FAQ. External links open in a new tab with no warning (`target="_blank"`).
- Nav "Conditions" goes to the same place as the hero "Explore treatments" button (`#treat`).

**Fix:** lead with one name (Chiswick Knee Clinic) and mention the group once, lower down; make nav and footer links with the same label go to the same place; mark links that leave the site.

### Issue 9 (low to medium). Accessibility details

- **Heading order:** the first headings after the H1 are three H3s in the trust strip ("Consultant-led", "Rapid imaging", "Personalised recovery") before any H2. Fix: make them H2s, or turn them into styled paragraphs.
- **Repeated link text without context:** "View on Google Maps" and "Directions" appear three times each, and "020 7483 5160" many times, with no `aria-label` saying which location. Fix: add `aria-label="Directions to 75 Harley Street"` and so on.
- **Content hidden until scripts run:** `.reveal{opacity:0;...}` is applied to most sections and only made visible by JavaScript. If the script fails or is blocked, most of the page is invisible. Fix: add the hidden state only when JavaScript has loaded (for example a `js` class on `<html>`).
- **No "skip to content" link** before the seven-item menu.
- No "click here" or bare "read more" links were found. No images lack alt text.

### Issue 10 (low). Share and search basics

- Meta description is 191 characters and will be cut off in Google (about 155 to 160 show). Title is 69 characters, slightly over the usual 60.
- No `twitter:card` tags on any page and no `og:image:alt`. The legal pages have no Open Graph tags (acceptable as they are `noindex`).
- Copyright "© 2026" is current. No dated news or old posts exist on the site.

---

## 5. Medical and factual statements for the surgeon to check

Listed without judgement. All are on https://chiswickkneeclinic.com/ unless stated. The site contains **no** success rates, outcome percentages, complication rates or recovery times.

**Credentials and service claims**

1. "director of the Wellington Knee Unit, the UK's first dedicated knee clinic."
2. "his research at Imperial feeds directly into how he operates."
3. "Book with him as your knee specialist in Chiswick and he sees you personally at every visit"
4. "You see a specialist knee consultant from your first visit, not a junior."
5. "80+ peer-reviewed publications · British Orthopaedic Association Robert Jones Gold Medal (2005)"
6. "Executive member & Trustee, British Association for Surgery of the Knee; former President, RSM Orthopaedics Section"
7. "Former professional cricketer, with real insight into getting athletes back to sport safely"
8. "Look for a fellowship-trained consultant with a strong academic record and real outcomes in your specific problem." (implies the surgeon is fellowship-trained; not stated)
9. "Priority access to MRI and diagnostics, with results explained clearly." and "we can arrange priority MRI"
10. Structured data (not visible text): `"knowsAbout":[... "Robotic knee replacement","Children’s knee surgery"]`. Robotic knee replacement is not mentioned anywhere in the visible text.

**Treatment and indication statements**

11. "Evidence-based options, from non-surgical care to surgery when it's right."
12. "Meniscal tears and cartilage damage, treated to save as much of your natural knee as possible."
13. "Help for knee osteoarthritis, whether that means injections, physiotherapy or surgery."
14. "Guided rehabilitation that restores confidence in movement"
15. "A lot of knee problems are best handled without surgery, using physiotherapy, targeted injections and activity advice."
16. "Often the consultation itself is enough to reach a diagnosis."
17. "Take home the Omknee Health range , recovery supplements, wound care and waterproof covers" (and FAQ: "the Omknee Health range , recovery supplements, wound care and waterproof covers , supports you at home between appointments."). Implied benefit of supplements in recovery.

**Children**

18. "[the surgeon] sees children from age 8 at our Chiswick clinic"
19. "Young knees are still growing, so their injuries are not always the same as an adult's."
20. "ACL tears in children need care that protects the growth plates, the soft growing areas near the ends of the bones. If surgery is needed, the technique is chosen to suit your child's age and growth."
21. "A discoid meniscus is an unusually shaped cartilage pad, seen mostly in younger children. It can cause clicking, catching or a knee that will not fully straighten."
22. "Torn cartilage in children is repaired where possible, to save the natural knee."
23. "A kneecap that slips out of place, and knock knees (genu valgum), are assessed with your child's growth in mind. Many are managed without surgery."
24. Red-flag list: "After a knee injury, book a specialist assessment if: the knee swells up within a few hours / your child cannot put weight on the leg / they cannot lift the leg straight while lying down / the knee locks, catches or gives way"
25. "Swelling after an injury can mean a serious injury inside the knee, even when an X-ray looks normal."
26. "Seek urgent advice from your GP or emergency department if your child's foot is cold, pale or numb, or if the pain is severe and getting worse."

**Legal page**

27. https://chiswickkneeclinic.com/terms-and-conditions.html: "If you have a medical emergency, call 999 or go to your nearest emergency department."

---

## 6. The single best section to rewrite in plain English

**URL:** https://chiswickkneeclinic.com/#treat (section "Holistic knee care, personally tailored")

**Current text, verbatim:**

> What we treat
>
> Holistic knee care, personally tailored
>
> Everyday aches or complex injuries, all diagnosed and treated in one place.
>
> Ligament & ACL injuries
> ACL tears, collateral ligament injuries and instability, assessed with a clear plan to get you moving again.
> About ACL injuries
>
> Cartilage & meniscus
> Meniscal tears and cartilage damage, treated to save as much of your natural knee as possible.
> About meniscus care
>
> Arthritis & joint care
> Help for knee osteoarthritis, whether that means injections, physiotherapy or surgery.
> About knee arthritis

**Why this one:** it is the section that answers the patient's first question, "do they treat my problem?", and it is the target of both "Conditions" in the nav and the hero's "Explore treatments" button. It has the highest share of long words on the site (24.8% of words have three or more syllables; Reading Ease 50.0) and names conditions in clinical terms ("ACL", "collateral ligament", "instability", "meniscal", "osteoarthritis") without saying what they feel like. A patient searches by symptom ("my knee gave way playing football", "my knee clicks and locks", "stiff, aching knee in the morning"), not by diagnosis. The children's section on the same page already shows the right style ("A discoid meniscus is an unusually shaped cartilage pad ... It can cause clicking, catching or a knee that will not fully straighten."), so the rewrite can follow it: one symptom line, then the name, then what the clinic does, with any clinical detail checked by the surgeon.
