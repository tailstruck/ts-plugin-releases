# Tailstrike User Survey 2026

A Google Forms–ready specification for the Tailstrike user survey.

**Primary goals**

1. **Understand usage** — how pilots actually fly with Tailstrike, which sims and aircraft, how often, and which parts of the shared-world / persistence experience they engage with.
2. **Prioritize the roadmap** — learn which existing features matter most and what users most want built next.

**How to use this doc**

Each question below lists everything you need to recreate it in Google Forms:

- **Type** — the Google Forms question type to choose (Short answer, Paragraph, Multiple choice, Checkboxes, Dropdown, Linear scale, Multiple-choice grid).
- **Required** — whether to toggle "Required" on.
- **Options** — the answer choices to paste in (one per line).
- **Logic** — any "Go to section based on answer" branching, plus notes.

Estimated completion time: **4–6 minutes**. Keep it short to protect response rates — required questions are marked; everything else is optional on purpose.

> Tip: In Google Forms, turn on **Settings → Make this a quiz: off**, **Collect email addresses: optional**, and **Limit to 1 response: off** (so anonymous pilots can answer). Add a progress bar under **Settings → Presentation → Show progress bar**.

---

## Section 1 — Welcome (intro screen)

**Section title:** Help shape the future of Tailstrike

**Description:**

> Thanks for flying with us. Tailstrike is a flight-sim social platform built on a shared, persistent world — and we want to build it around how *you* actually fly. This survey takes about 5 minutes and is anonymous unless you choose to share your contact at the end. There are no wrong answers; tell us what's true for you.

No questions on this screen — just **Next**.

---

## Section 2 — About you & your setup

### Q1. Which flight simulator(s) do you use with Tailstrike?

- **Type:** Checkboxes
- **Required:** Yes
- **Options:**
  - Microsoft Flight Simulator 2024
  - Microsoft Flight Simulator 2020
  - X-Plane 12
  - X-Plane 11
  - Prepar3D (P3D)
  - DCS World
  - Other… *(enable "Other" write-in)*

### Q2. How long have you been using Tailstrike?

- **Type:** Multiple choice
- **Required:** Yes
- **Options:**
  - Less than 1 month
  - 1–3 months
  - 3–6 months
  - 6–12 months
  - More than a year

### Q3. How would you describe yourself as a sim pilot?

- **Type:** Multiple choice
- **Required:** No
- **Options:**
  - Casual — I fly for fun and to relax
  - Enthusiast — I care about realism and procedures
  - Hardcore — full procedures, study-level aircraft, real-world charts
  - Aviation professional / student pilot
  - New to flight sim

### Q4. What kind of flying do you do most in Tailstrike?

- **Type:** Checkboxes
- **Required:** No
- **Options:**
  - General aviation (GA) / light aircraft
  - Airliners / tube liners
  - Bush / backcountry
  - VFR sightseeing
  - IFR / procedural
  - Military / fast jets
  - Helicopters
  - Other… *(enable "Other")*

---

## Section 3 — How you use Tailstrike

### Q5. In a typical week, how often do you fly with Tailstrike running?

- **Type:** Multiple choice
- **Required:** Yes
- **Options:**
  - Every day or almost every day
  - A few times a week
  - About once a week
  - A few times a month
  - Less than once a month
- **Logic:** If **"Less than once a month"** → *Go to Section 5 (Roadmap & priorities)*. (We'll skip the engagement deep-dive for lapsed users and instead learn what would bring them back.)

### Q6. What are the main reasons you use Tailstrike? *(pick up to 3)*

- **Type:** Checkboxes
- **Required:** Yes
- **Options:**
  - Flying in a shared world with other live pilots
  - My aircraft and progress persist between sessions
  - The sense of a living, continuous world
  - Meeting and flying with other people (social)
  - Tracking my flights / logbook / stats
  - Events, group flights, and community activities
  - Realism and immersion
  - Other… *(enable "Other")*
- **Note:** Add validation → "Select at most 3" under the question's three-dot menu → Response validation.

### Q7. How do you usually fly in the shared world?

- **Type:** Multiple choice
- **Required:** No
- **Options:**
  - Mostly solo, but enjoying that the world is live around me
  - With friends I already know
  - With people I meet through Tailstrike
  - In organized events or group flights
  - It varies a lot

### Q8. How important is each of these to your Tailstrike experience?

- **Type:** Multiple-choice grid
- **Required:** No
- **Rows:**
  - Shared / persistent world
  - Aircraft & progress persistence
  - Seeing other live pilots around me
  - Social features (chat, friends, groups)
  - Logbook & flight history
  - Events & community activities
  - Realism & immersion
- **Columns:**
  - Not important
  - Slightly
  - Moderately
  - Very
  - Essential
- **Note:** Turn on "Require a response in each row" → off (keep optional), but enable "Limit to one response per column" → off.

### Q9. Aircraft persistence is a core part of Tailstrike. How well does it work for you today?

- **Type:** Linear scale
- **Required:** No
- **Scale:** 1 to 5
- **Labels:** 1 = "Frustrating / unreliable", 5 = "Works great"

### Q10. Tell us about a recent flight or moment in Tailstrike that stood out — good or bad.

- **Type:** Paragraph
- **Required:** No
- **Note:** Optional but gold for qualitative insight. Keep it open-ended.

---

## Section 4 — What's working (satisfaction signals)

### Q11. How likely are you to recommend Tailstrike to a fellow sim pilot?

- **Type:** Linear scale
- **Required:** Yes
- **Scale:** 0 to 10
- **Labels:** 0 = "Not at all likely", 10 = "Extremely likely"
- **Note:** This is your NPS question — keep the 0–10 scale exactly.

### Q12. What's the single best thing about Tailstrike right now?

- **Type:** Paragraph
- **Required:** No

### Q13. What's the most frustrating thing about Tailstrike right now?

- **Type:** Paragraph
- **Required:** No

---

## Section 5 — Roadmap & priorities

### Q14. How much would you value each of these potential improvements?

- **Type:** Multiple-choice grid
- **Required:** No
- **Rows:**
  - More reliable aircraft persistence / saved states
  - Deeper social features (groups, voice, friend flights)
  - Live ATC or shared traffic awareness
  - Shared-world events and seasonal activities
  - Career / progression systems
  - Better logbook, stats, and flight replay
  - Economy / aircraft ownership & maintenance
  - Broader aircraft & sim compatibility
  - Performance, stability, and fewer disconnects
- **Columns:**
  - Don't care
  - Nice to have
  - Important
  - Top priority
- **Note:** This is the core roadmap-prioritization question. Keep wording neutral so you don't lead respondents.

### Q15. If we could only build ONE thing next, what should it be?

- **Type:** Paragraph
- **Required:** Yes
- **Note:** Forcing a single answer surfaces true priorities better than a checklist. Worth making required.

### Q16. Is there anything that has made you fly Tailstrike less, or stop entirely?

- **Type:** Paragraph
- **Required:** No
- **Note:** Especially valuable for the lapsed users routed here from Q5.

### Q17. How would you feel if Tailstrike went away tomorrow?

- **Type:** Multiple choice
- **Required:** No
- **Options:**
  - Very disappointed
  - Somewhat disappointed
  - Not disappointed
- **Note:** The "Sean Ellis" product-market-fit question. The % of "Very disappointed" is a strong PMF signal to track over time.

---

## Section 6 — Staying in touch (optional)

**Section description:**

> That's it — thank you! These last questions are completely optional.

### Q18. Can we contact you to follow up on your answers (e.g. a short interview or beta invites)?

- **Type:** Multiple choice
- **Required:** No
- **Options:**
  - Yes, happy to chat
  - Maybe — only for beta features
  - No thanks
- **Logic:** If **"No thanks"** → submit. Otherwise show Q19.

### Q19. Your email or Tailstrike handle (optional)

- **Type:** Short answer
- **Required:** No
- **Note:** Add response validation → Text → Email (with "This isn't a valid email" message) only if you want to enforce email format. Leave unvalidated if you want to allow in-game handles too.

### Q20. Anything else you'd like the Tailstrike team to know?

- **Type:** Paragraph
- **Required:** No

---

## Confirmation message

Set under **Settings → Presentation → Confirmation message**:

> 🛩️ Thank you — your answers go straight to the people building Tailstrike. We read every response. Clear skies, and see you in the world.

---

## Appendix — Analysis cheat sheet

When responses come in, here's how each question maps back to your two goals:

| Goal | Lean on these questions |
|------|------------------------|
| **Understand usage** | Q1–Q9 (sims, pilot type, flying style, frequency, motivations, how they fly the shared world, feature importance grid, persistence reliability) |
| **Prioritize roadmap** | Q14 (value grid), Q15 (single next thing), Q11 (NPS trend), Q17 (PMF signal), Q13/Q16 (frustrations to fix) |

**Quick wins to watch:**

- **Q11 NPS** — % Promoters (9–10) minus % Detractors (0–6). Track each survey wave.
- **Q17 PMF** — aim for ≥40% "Very disappointed."
- **Q14 + Q15 cross-tab** — features that score "Top priority" in the grid *and* show up repeatedly in the free-text "one thing" answer are your highest-confidence bets.
- **Segment by Q5 frequency and Q3 pilot type** — daily hardcore pilots and casual weekly flyers often want very different things; don't average them together.
