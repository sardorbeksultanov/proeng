# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: applicants aged 16–20 in Tashkent — school students and recent school leavers who need an IELTS band for university admission (in Uzbekistan or abroad). They prepare alongside school, usually on a phone or a home laptop, often with a fixed exam date and a target band set by a university. Parents frequently pay and take part in choosing a teacher.

## Product Purpose

ProENG is the brand of an individual IELTS instructor in Tashkent who runs a small learning centre. The site does three jobs:

1. Presents the teacher and the ProENG brand and turns a visitor into a lesson enquiry.
2. Publishes a regularly updated feed of practical IELTS articles (for example, how to write a pie chart answer).
3. Offers mock exams in the computer-delivered IELTS format: timer, question navigation, automatic marking for Reading and Listening, word counter for Writing.

Success: an applicant practises on the site for free, trusts the teacher because the material is useful, and writes to book lessons.

## Positioning

- One-to-one only: every student gets a personal plan built around their target band and exam date, no groups.
- A free open platform: articles and mock tests are available to everyone, which most private teachers do not offer.
- A premium service: a small centre for people who pay for attention and quality.

## Operating Context

- Students use the site between lessons: read an article on one task type, then sit a timed mock test.
- Writing answers are not auto-marked; the student copies or downloads the answer and sends it to the teacher.
- Enquiries go to the teacher directly (Telegram, phone).
- The teacher adds articles and tests by editing content files; they have only basic web skills.

## Capabilities and Constraints

- Static site: plain HTML, CSS and JavaScript, no build step, no backend. Content lives in `content/` (Markdown articles, JSON tests), brand data in `js/config.js`.
- Test results are stored only in the student's browser. Registration and a teacher-side results view are not built; undecided.
- Interface and articles in three languages: Russian, Uzbek and English. Test content itself is always in English.
- The lesson price is deliberately not shown on the site.
- All test content must be original; third-party test material is not included.
- The demo will most likely run on a local server; public hosting is undecided.

## Brand Commitments

- Name: ProENG.
- No logo file, brand colours or photography have been supplied yet.

## Evidence on Hand

- Teacher facts: graduate of Westminster International University in Tashkent (Business Management, Marketing); teaches individually at their own centre and part-time at a private school.
- Three original articles in `content/articles/`.
- Three original tests in `content/tests/`: a full 40-question Reading test, a short Listening demo (browser speech, no recorded audio), a Writing test.
- Not available, must not be invented: the teacher's name and photo, IELTS score, student results, testimonials, student numbers, contact details.

## Product Principles

- Useful before persuasive: the free material is the proof of quality.
- The exam screen stays close to the real computer-delivered test; familiarity matters more than expression there.
- One teacher, one student: the site speaks to a single person, not to a crowd.
- Nothing is claimed that cannot be shown.
- The teacher can update content without a developer.
