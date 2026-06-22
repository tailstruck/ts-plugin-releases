# Tally Build Sheet — Tailstrike User Survey 2026

A click-by-click sheet to build the survey in [Tally](https://tally.so) on the **free** plan.
Everything here is achievable on the free tier (unlimited forms/responses, conditional
logic, hidden fields, webhooks, Google Sheets). Estimated build time: **~15 minutes**.

Legend: each question lists the **Tally block type** to add (press `/` in the editor to
insert a block), whether it's **Required**, the **options** to paste, and any **logic**.

---

## 0. One-time setup

1. Sign up at **tally.so** (free). No credit card.
2. Click **+ Create form** → **Start from scratch**.
3. Name it **"Tailstrike User Survey 2026"** (top-left title).
4. Open **⚙ Settings → Hidden fields** and add these (used to link each response to a
   real account — see §6 for how they get populated):
   - `user_id`
   - `email`
   - `plan` *(optional — for segmenting paid vs free)*
   - `hours_flown` *(optional — joins answers to real usage)*
   - `signup_date` *(optional)*
5. **Settings → Form behaviour**: turn on **"Show progress bar"**.
6. **Settings → Notifications**: optionally add your email for a ping on each response.

> The hidden fields are invisible to the respondent but get saved on every submission,
> so you can later join answers to that user's real activity. Skip them only if you're
> sending one public link with no account context.

---

## 1. Welcome (form header)

At the very top, above the first question, add a **Title** block and a **Text** block:

- **Title:** Help shape the future of Tailstrike
- **Text:**
  > Thanks for flying with us. Tailstrike is built on a shared, persistent world — and we
  > want to build it around how *you* actually fly. This takes about 5 minutes and is
  > anonymous. There are no wrong answers; tell us what's true for you.

---

## 2. About you & your setup

### Q1 — Which flight simulator(s) do you use with Tailstrike?
- **Block:** Checkboxes · **Required:** Yes · **"Other" option:** On
- Options:
  - Microsoft Flight Simulator 2024
  - Microsoft Flight Simulator 2020
  - X-Plane 12
  - X-Plane 11
  - Prepar3D (P3D)
  - DCS World

### Q2 — How long have you been using Tailstrike?
- **Block:** Multiple choice · **Required:** Yes
- Options: Less than 1 month · 1–3 months · 3–6 months · 6–12 months · More than a year

### Q3 — How would you describe yourself as a sim pilot?
- **Block:** Multiple choice · **Required:** No
- Options:
  - Casual — I fly for fun and to relax
  - Enthusiast — I care about realism and procedures
  - Hardcore — full procedures, study-level aircraft, real-world charts
  - Aviation professional / student pilot
  - New to flight sim

### Q4 — What kind of flying do you do most in Tailstrike?
- **Block:** Checkboxes · **Required:** No · **"Other" option:** On
- Options: General aviation (GA) · Airliners · Bush / backcountry · VFR sightseeing ·
  IFR / procedural · Military / fast jets · Helicopters

---

## 3. How you fly *(insert a Page break before this section)*

### Q5 — In a typical week, how often do you fly with Tailstrike running?
- **Block:** Multiple choice · **Required:** Yes
- Options:
  - Every day or almost every day
  - A few times a week
  - About once a week
  - A few times a month
  - Less than once a month
- **LOGIC (important):** Add a conditional rule on this question →
  **If answer is "Less than once a month" → Skip to "Roadmap & priorities" page.**
  (This routes lapsed users past the engagement deep-dive straight to what would bring
  them back. Set it up via the question's **··· → Add logic / Jump to**.)

---

## 4. How you use Tailstrike *(insert a Page break before this section)*

### Q6 — What are the main reasons you use Tailstrike? *(pick up to 3)*
- **Block:** Checkboxes · **Required:** Yes
- In **··· → Options**, set **"Limit number of choices" = 3**.
- Options:
  - Flying in a shared world with other live pilots
  - My aircraft and progress persist between sessions
  - The sense of a living, continuous world
  - Meeting and flying with other people (social)
  - Tracking my flights / logbook / stats
  - Events, group flights, and community activities
  - Realism and immersion
  - *("Other" option: On)*

### Q7 — How do you usually fly in the shared world?
- **Block:** Multiple choice · **Required:** No
- Options:
  - Mostly solo, but enjoying that the world is live around me
  - With friends I already know
  - With people I meet through Tailstrike
  - In organized events or group flights
  - It varies a lot

### Q8 — How important is each of these to your experience?
- **Block:** Matrix · **Required:** No
- **Rows:** Shared / persistent world · Aircraft & progress persistence · Seeing other
  live pilots · Social features · Logbook & history · Events & community · Realism & immersion
- **Columns:** Not important · Slightly · Moderately · Very · Essential

### Q9 — How well does aircraft persistence work for you today?
- **Block:** Linear scale · **Required:** No
- **Scale:** 1 → 5 · Left label "Frustrating / unreliable" · Right label "Works great"

### Q10 — Tell us about a recent flight or moment that stood out — good or bad.
- **Block:** Long answer · **Required:** No

---

## 5. What's working *(insert a Page break before this section)*

### Q11 — How likely are you to recommend Tailstrike to a fellow sim pilot?
- **Block:** Linear scale · **Required:** Yes
- **Scale:** 0 → 10 · Left label "Not at all likely" · Right label "Extremely likely"
- *(This is your NPS question — keep 0–10 exactly.)*

### Q12 — What's the single best thing about Tailstrike right now?
- **Block:** Long answer · **Required:** No

### Q13 — What's the most frustrating thing right now?
- **Block:** Long answer · **Required:** No

---

## 6. Roadmap & priorities *(insert a Page break before this — this is the jump target from Q5)*

### Q14 — How much would you value each of these potential improvements?
- **Block:** Matrix · **Required:** No
- **Rows:** More reliable persistence/saved states · Deeper social features · Live ATC /
  shared traffic awareness · Shared-world events & seasonal activities · Career / progression ·
  Better logbook, stats & replay · Economy / aircraft ownership & maintenance ·
  Broader aircraft & sim compatibility · Performance, stability & fewer disconnects
- **Columns:** Don't care · Nice to have · Important · Top priority

### Q15 — If we could only build ONE thing next, what should it be?
- **Block:** Long answer · **Required:** Yes

### Q16 — Has anything made you fly Tailstrike less, or stop entirely?
- **Block:** Long answer · **Required:** No

### Q17 — How would you feel if Tailstrike went away tomorrow?
- **Block:** Multiple choice · **Required:** No
- Options: Very disappointed · Somewhat disappointed · Not disappointed
- *(The PMF signal — track % "Very disappointed" over time; aim for ≥40%.)*

---

## 7. Wrap up *(insert a Page break before this section)*

### Q18 — Can we contact you to follow up (short interview or beta invites)?
- **Block:** Multiple choice · **Required:** No
- Options: Yes, happy to chat · Maybe — only for beta features · No thanks
- *(We already capture their email via the hidden field, so no need to ask for it.)*

### Q19 — Anything else you'd like the Tailstrike team to know?
- **Block:** Long answer · **Required:** No

### Thank-you page
- **Settings → After submit / Thank-you page** message:
  > 🛩️ Thank you — your answers go straight to the people building Tailstrike. We read
  > every response. Clear skies, and see you in the world.

---

## 8. Where responses go (pick one in Tally → "Integrations")

- **Google Sheets** *(zero code):* Integrations → Google Sheets → Connect → choose a sheet.
  Every submission (including the hidden `user_id`/`email`) appends a row. Done.
- **Webhook → your Postgres** *(for joining with usage data):* Integrations → Webhooks →
  paste your endpoint URL. See `surveys/webhook/` in this repo for the ready-made handler,
  Prisma model, and signature verification.

---

## 9. Sharing it (account linkage)

Tally gives you a public link like `https://tally.so/r/XXXXXX`. To attach a logged-in
user's identity, append the hidden fields as URL params when you link to it from the app:

```
https://tally.so/r/XXXXXX?user_id={{currentUser.id}}&email={{currentUser.email}}&plan={{currentUser.plan}}&hours_flown={{currentUser.hoursFlown}}
```

- **In-app:** render a "Take the survey" button/banner whose href is built per-user as above.
- **Email/Discord blast:** for logged-out reach, either send the bare link (anonymous) or
  generate per-user links with `user_id` filled in.
- **Embed option:** Tally → Share → Embed gives an `<iframe>`/script you can drop on a
  `/survey` route; the same `?user_id=…` params work on the embed URL.

---

## 10. Your checklist

- [ ] Create Tally account
- [ ] Build form from §1–§7 (the mechanical part — ~15 min)
- [ ] Add hidden fields (§0.4)
- [ ] Add the Q5 skip-logic (§3) and the Q6 "limit 3" rule (§4)
- [ ] Connect Google Sheets **or** paste the webhook URL (§8)
- [ ] Build the per-user share link / embed (§9)
- [ ] Send it to pilots 🛫
