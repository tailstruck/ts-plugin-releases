/**
 * SurveyCallout — drop-in "Take the survey" CTA for the Tailstrike app (hangarone).
 *
 * Framework-neutral React: works under Next.js today and a Vite + React SPA after the
 * migration. No app-specific imports — you pass the logged-in user's fields as props.
 *
 * What it does:
 *   Builds a Tally form URL with the logged-in user's identity attached as Tally
 *   "hidden fields" (?user_id=…&email=…). Every response then lands in your Google
 *   Sheet already linked to a real account, so you can join answers to usage later.
 *
 * Setup:
 *   1. Build the form from surveys/tally-build-sheet.md and copy its share link
 *      (looks like https://tally.so/r/XXXXXX).
 *   2. Set TALLY_FORM_URL below (or read it from an env var).
 *   3. Render <SurveyCallout user={currentUser} /> somewhere logged-in (dashboard,
 *      post-flight screen, a dismissible top banner, etc.).
 *
 * Hidden fields must be created in Tally first (Settings → Hidden fields):
 *   user_id, email, plan, hours_flown, signup_date  (see the build sheet, §0.4).
 */

// In Next.js App Router this needs to be a client component. Harmless under Vite.
'use client';

import { useMemo } from 'react';

// Prefer an env var so the form can change without a code edit.
// Next:  process.env.NEXT_PUBLIC_TALLY_FORM_URL
// Vite:  import.meta.env.VITE_TALLY_FORM_URL
const TALLY_FORM_URL =
  (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_TALLY_FORM_URL) ||
  'https://tally.so/r/XXXXXX'; // TODO: replace with your real Tally form link

export interface SurveyUser {
  id: string;
  email?: string;
  plan?: string;
  /** Real flight hours, for joining answers to actual usage. */
  hoursFlown?: number;
  /** ISO date string. */
  signupDate?: string;
}

/** Build a Tally URL with the user's identity as hidden fields. */
export function buildSurveyUrl(user: SurveyUser, baseUrl: string = TALLY_FORM_URL): string {
  const url = new URL(baseUrl);
  url.searchParams.set('user_id', user.id);
  if (user.email) url.searchParams.set('email', user.email);
  if (user.plan) url.searchParams.set('plan', user.plan);
  if (typeof user.hoursFlown === 'number') {
    url.searchParams.set('hours_flown', String(user.hoursFlown));
  }
  if (user.signupDate) url.searchParams.set('signup_date', user.signupDate);
  // Hide Tally's own header/footer chrome when embedded; ignored for the standalone link.
  url.searchParams.set('transparentBackground', '1');
  return url.toString();
}

interface SurveyCalloutProps {
  user: SurveyUser;
  /** Optional: override the form URL (e.g. a different survey wave). */
  formUrl?: string;
  className?: string;
}

/**
 * A small, dismiss-free banner. Replace the inline styles/classNames with your
 * design system (this is intentionally dependency-free so it drops in anywhere).
 */
export function SurveyCallout({ user, formUrl, className }: SurveyCalloutProps) {
  const href = useMemo(() => buildSurveyUrl(user, formUrl), [user, formUrl]);

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '12px 16px',
        borderRadius: 12,
        background: 'rgba(56, 132, 255, 0.10)',
        border: '1px solid rgba(56, 132, 255, 0.25)',
      }}
    >
      <span>
        ✈️ Help shape what we build next — got 5 minutes for a quick pilot survey?
      </span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          flexShrink: 0,
          padding: '8px 14px',
          borderRadius: 8,
          fontWeight: 600,
          textDecoration: 'none',
          background: '#3884ff',
          color: '#fff',
        }}
      >
        Take the survey
      </a>
    </div>
  );
}

/**
 * Optional: full-page embed instead of a link-out. Render on a `/survey` route.
 * Keeps pilots inside the app; the same hidden fields ride along on the iframe URL.
 */
export function SurveyEmbed({ user, formUrl }: SurveyCalloutProps) {
  const src = useMemo(() => buildSurveyUrl(user, formUrl), [user, formUrl]);
  return (
    <iframe
      src={src}
      title="Tailstrike User Survey"
      style={{ width: '100%', height: '100vh', border: 0 }}
      loading="lazy"
    />
  );
}

export default SurveyCallout;
