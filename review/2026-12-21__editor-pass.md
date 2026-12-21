# Editor pass: F-0047 knee clinic sites (21 December 2026)

Checked against the live sites fetched today with curl (20 pages of childrensknee.com, the home page and three legal pages of chiswickkneeclinic.com) and against the two working files in review/. No form was submitted and no one was contacted. No files in the delivery repository were edited.

## What checked out

- childrensknee.com: 20 pages (sitemap-0.xml lists 20 and all return 200); six conditions and 12 condition pages; the meta description quote; "Parents, carers and young people"; "a reading age of about 9 to 11"; the OCD, About, Privacy and conflicts-of-interest placeholders; the draft banner, "To be confirmed", "Last reviewed 4 October 2026" on all 12 condition pages; "When to get help urgently" only on the ACL and kneecap families pages (4 of 6 lack it), and none of the four gives post-operation warning signs; "One site, two audiences" and the families card text; "Families page" six times; no phone, email or address anywhere; five drawings on the kneecap page, each with a text alternative; four families pages with no pictures; the longest title is 120 characters; "4 October 2027" and "Oct 4, 2027" on the same pages; 50 unique DOI links; one h1 per page, lang en-GB, dark mode in the CSS; every line of the meniscus "Outlook and risks" quote is word for word.
- chiswickkneeclinic.com: `REPLACE_WITH_WEB3FORMS_ACCESS_KEY` in the form source, plus the exact error message; 7 links to #book; 10 tel: links; the profile link appears three times and returns 404 "Page not found"; "Last updated: [DATE]" and "Template for review. This is a working draft" on all three legal pages; "[retention period, for example 12 months]"; the cookie page describes a banner and analytics, and the site loads neither; "We never share them with third parties" against the privacy page's list of the form provider, booking system and hospitals; the "What we treat" quote is word for word; "You're welcome to book a self-referred consultation", "before anything goes ahead", "Call ... for current fees", "We aim to see you quickly", "We only recommend surgery when it's genuinely the right call"; maps load only on a tap; there is no link to childrensknee.com; the form fields are labelled; the reduced-motion rule is present.
- Counts against the working files: 27 (Chiswick, items 1 to 27); 149 (families pages 26+22+26+18+26+28 = 146, plus 3 from other pages); 178 appendix lines; families Flesch-Kincaid grades 4.1 to 5.7; Chiswick Reading Ease 64.1 overall, surgeon 43.1, conditions 50.0.
- No em dashes in any page or in explainer.js. No American spellings in the visible text (the only "color" hits are CSS and SVG attributes). The surgeon is not named anywhere on our pages or in any URL on them.

## Findings

### MUST

1. **proposals/index.html**, section 3 intro
   Text: "is the hardest to read on the site (Reading Ease 50)"
   Problem: this is wrong. The surgeon section scores 43, so it is harder (working file, Chiswick table).
   Replace: "is one of the two hardest to read on the site (Reading Ease 50; only the surgeon section, at 43, is harder)"

2. **slides/index.html**, Chiswick top-issues slide
   Text: "conditions section hardest to read"
   Problem: the same error as finding 1.
   Replace: "surgeon and conditions sections hardest to read"

3. **review/index.html**, meniscus issue
   Text: "gives four different-sounding figures ("1 in 6", "1 in 11", "1 in 5", "1 in 11") from four studies measuring slightly different things"
   Problem: the live page gives the last two figures ("about 1 in 5 ... About 1 in 11 repairs failed") from one study ("In a large recent study"). That makes three studies, and our own "Where these numbers come from" box says the same.
   Replace: "gives four different-sounding figures ("1 in 6", "1 in 11", "1 in 5", "1 in 11") from three studies that measured different things"

4. **proposals/index.html**, section 2 intro
   Text: "gives four different-sounding figures from four studies"
   Replace: "gives four different-sounding figures from three studies"

5. **slides/index.html**, "What we propose · 2"
   Text: "Four studies, four measures, no guide to which applies."
   Replace: "Three studies, four figures, no guide to which matters most."

6. **proposals/index.html**, lead paragraph
   Text: "every clinical statement stays as the surgeon wrote it, or is marked for the surgeon to choose."
   Problem: this invents a fact. The live pages say the author is "To be confirmed", and the clinic copy has no named author.
   Replace: "every clinical statement stays as the site has it, or is marked for the surgeon to check or choose."

7. **slides/index.html**, team slide
   Text: "Clinical reviewer (new) Checks every medical claim against reputable sources; flags issues to you."
   Problem: this breaks the rule. It says that clinical statements are checked and judged, and every other page says we only list them.
   Replace: "Clinical reviewer (new) Lists every medical claim, with where it appears, for you to check. No judgement, no advice, no changes to clinical wording."

8. **proposals/index.html**, section 3, "Proposed"
   Text: "Often after a twist in sport." and "Where treatment is needed, we aim to save as much of your own knee as possible."
   Problem: both are new or reworded clinical statements (cause of injury; the live text says "treated to save as much of your natural knee as possible"), but neither is highlighted. That breaks the page's own rule that clinical wording is marked.
   Replace: wrap both in `<mark>`: "<mark>Often after a twist in sport.</mark>" and "<mark>Where treatment is needed, we aim to save as much of your own knee as possible.</mark>"

9. **proposals/index.html**, section 1, "Proposed"
   Text: "Children's knees are still growing, so they are not small adult knees."
   Problem: this is a clinical statement, and it adds a cause the live site does not state (the About page says only "Children's knees are not small adult knees."). It is not highlighted.
   Replace: "<mark>Children's knees are not small adult knees.</mark> Start with what you have noticed:"

10. **proposals/index.html**, section 2, "Proposed shape"
    Text: "What makes another operation more likely" / "A complex or "bucket-handle" tear ..." / "The first year after surgery: this is when the risk of a repair failing is highest."
    Problem: this changes the clinical meaning. The live text says "Repeat tears are more common with complex and bucket-handle tears". It does not say that another operation is more likely. Time since surgery is also listed as if it were a risk factor. None of this is highlighted.
    Replace: heading "<mark>When a repair is more likely to fail</mark>"; items "<mark>Repeat tears are more common with complex and bucket-handle tears (a large tear that flips into the middle of the knee).</mark>" and "<mark>The risk of a repair failing is highest in the first year.</mark>"

11. **proposals/index.html**, section 2, inside the "Where these numbers come from" box
    Text: "The studies measured slightly different things, which is why the numbers differ."
    Problem: this is our own judgement of the evidence. It is not from the live page.
    Replace: "<mark>The studies measured different things.</mark> Which figure to lead with is for the surgeon to choose."

12. **index.html**, card 2
    Text: "One section rewritten in plain English, side by side with the current text."
    Problem: the rewrite page has three sections.
    Replace: "Three sections rewritten in plain English, side by side with the current text."

13. **index.html** ("as a parent or patient would, mostly on a phone"), **review/index.html** ("mostly as a phone user would") and **slides/index.html** slide 1 ("read as a parent or patient would, on a phone.")
    Problem: our own method says "We did not test on a physical phone", and phone layout was "judged from the styles".
    Replace (index): "as a parent or patient would, with phone screens in mind." Replace (review): "We read every public page of both sites as a parent or patient would, with phone screens in mind:" Replace (slides): "read as a parent or patient would, with phone screens in mind."

14. **review/index.html**, Chiswick placeholder images
    Text: "A grey box labelled "Clinic photography""
    Problem: the box is a dark blue gradient (#194A63 to #103648), not grey.
    Replace: "A blue box labelled "Clinic photography""

### SHOULD

15. **review/index.html**, Chiswick placeholder images
    Text: "three tiles labelled "Consultation", "Imaging", "Recovery" fill the top of the page."
    Problem: on phones the tiles come after the opening text and buttons, so "fill the top" overstates it.
    Replace: "three tiles labelled "Consultation", "Imaging", "Recovery" sit in the opening section."

16. **review/index.html**, Chiswick missing info
    Text: "Opening hours differ between the top bar, the footer and the search data."
    Problem: the top bar and the search data agree (Mon to Fri, 8:00 to 17:30). Only the footer differs.
    Replace: "The footer adds "Saturday: by appointment only", which the top bar and the search data leave out."

17. **review/index.html**, Chiswick reading level
    Text: "(Flesch Reading Ease 64, about age 12)"
    Problem: "about age 12" comes from the Flesch-Kincaid grade (6.7), not from Reading Ease 64.
    Replace: "(Flesch Reading Ease 64; Flesch-Kincaid grade 6.7, about age 12)"

18. **review/index.html** ("Sources shown on every page, with links") and **slides/index.html** ("Sources on every page")
    Problem: the home, About, families and trainees index pages have no sources. It is the 12 condition pages that have them.
    Replace: "Sources shown on every condition page, with links" / "Sources on every condition page"

19. **review/index.html**, strength
    Text: "Risks as "1 in 10", not percentages, used consistently, the form parents understand best."
    Problem: "understand best" is an unsourced research claim. Also, the trainee pages use percentages.
    Replace: "Risks on the families pages as "1 in 10", not percentages, a form many parents find easier."

20. **review/index.html**, Chiswick strength heading
    Text: "Non-surgical care first:"
    Problem: this reads as our endorsement of a clinical approach.
    Replace: "Says plainly when it recommends surgery:"

21. **review/index.html**, meniscus issue
    Text: "with no guide to which applies to a child."
    Problem: all the studies are in children, so the phrase is confusing.
    Replace: "with no guide to which figure a parent should go by."

22. **proposals/index.html**, section 2 "Now (verbatim)"
    Problem: the live section ends with a further paragraph on discoid meniscus ("After reshaping and repair of a discoid meniscus, most children do very well ..."), which is left out.
    Replace the label with: "Now (verbatim, the meniscus repair part)"

23. **proposals/index.html**, section 2 note
    Text: ""Often only part of it has failed" is from the same page."
    Problem: the live text is lower case, inside a longer sentence: "when a repair fails, often only part of it has failed".
    Replace: ""when a repair fails, often only part of it has failed" is from the same page."

24. **proposals/index.html**, section 1, "Proposed"
    Text: "Every page is written for parents and young people"
    Problem: the trainee pages are not.
    Replace: "Every families page is written for parents and young people"

25. **slides/index.html**, children's site top issues
    Text: ""[Contact details to be added by the site owner.]" is visible on About; the privacy page has the same."
    Problem: the privacy page has a different placeholder.
    Replace: "... is visible on About; the privacy page has a similar placeholder."

26. **slides/index.html**, Chiswick top issues
    Text: ""Read his full profile and judge for yourself" leads to "page not found", three times."
    Problem: there are three different links, and that wording appears in only one of them.
    Replace: "Three links to the surgeon's full profile, including "Read his full profile and judge for yourself", lead to "page not found"."

27. **slides/index.html**, "Who they serve"
    Text: "plus two central London sites"
    Problem: the Wellington Hospital (NW8) is not usually called central London.
    Replace: "plus Harley Street and the Wellington Hospital"

28. **slides/index.html**, also-line
    Text: ""OCD" read as the mental health condition"
    Replace: ""OCD" may be read as the mental health condition"

29. **explainer/index.html**, kicker
    Text: "Proposal 2 · a mock-up"
    Problem: the rewrites page is Proposal 2, and the home page numbers the explainer 3.
    Replace: "Proposal 3 · a mock-up"

30. **explainer/index.html**
    Text: "Every line of text is checked by the surgeon before anything is proposed for the live site."
    Problem: the present tense reads as if the text has already been checked.
    Replace: "Every line of text will be checked by the surgeon before anything is proposed for the live site."

31. **explainer/index.html**
    Text: "The lower leg turns about one point here; a real knee rolls and glides."
    Replace: "In this drawing the lower leg turns around a single point; a real knee rolls and glides."

32. **explainer/index.html** ("Next for the cell: ... the dev builds it properly") and **slides/index.html** ("How the agile cell works")
    Problem: jargon.
    Replace: "Next for the team: ... the developer builds it properly" / "How the team works"

33. **index.html** (title, h1 "Two knee clinic websites", and meta description "two knee clinic websites")
    Problem: our own review says childrensknee.com is an information site, not a clinic.
    Replace: "Two knee websites" / "two knee websites" (title: "F-0047: Two knee websites, a content review and proposals"). Keep the same wording in og:title and twitter:title.

34. **review/index.html**: "show their scaffolding"
    Problem: a metaphor that some readers may not follow.
    Replace: "still show signs of being unfinished"

35. **index.html** and **slides/index.html**: "through Dinis Cruz" / "through Dinis" / "Dinis's point of contact"
    Not a rule break if Dinis Cruz has agreed to be named, as the project owner. Confirm consent before the slides go to the surgeon.

## Verdict

PASS WITH FIXES (14 MUST, 21 SHOULD). There are no em dashes, no American spellings, the surgeon is not named, and the booking-form claim holds in the source. Fix the MUST items before the pages go to the surgeon. The most serious is the slide that says the clinical reviewer "checks every medical claim".
