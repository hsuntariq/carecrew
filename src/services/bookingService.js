/**
 * ─────────────────────────────────────────────────────────────
 *  BOOKING SERVICE — the single seam between UI and backend
 * ─────────────────────────────────────────────────────────────
 *  Right now this validates the payload and resolves locally.
 *  When you connect Firebase / Supabase / a REST or Laravel API,
 *  replace ONLY the marked block below. No component changes needed.
 * ─────────────────────────────────────────────────────────────
 */

import { normalisePakistaniPhone } from '../utils/validation';

/** Shapes the raw form state into a clean payload for storage/sending. */
export function buildBookingPayload(form, serviceName) {
  return {
    // What they want
    service: { id: form.serviceId, name: serviceName },
    requirements: {
      commitment: form.commitment,
      residency: form.residency,
      experience: form.experience || null,
      genderPreference: form.genderPreference || null,
      householdSize: form.householdSize || null,
      duties: form.duties || [],
      notes: form.notes?.trim() || null,
    },
    // Where
    location: {
      city: form.city,
      area: form.area?.trim(),
      address: form.address?.trim() || null,
    },
    // Who
    contact: {
      name: form.name?.trim(),
      phone: normalisePakistaniPhone(form.phone),
      phoneRaw: form.phone?.trim(),
      whatsapp: form.whatsapp ? normalisePakistaniPhone(form.whatsapp) : normalisePakistaniPhone(form.phone),
      email: form.email?.trim() || null,
    },
    // When
    schedule: {
      startDate: form.startDate || null,
      flexible: !form.startDate,
    },
    meta: {
      submittedAt: new Date().toISOString(),
      source: 'website-booking-form',
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
    },
  };
}

/**
 * Submits a booking request.
 * @returns {Promise<{ok: boolean, reference?: string, error?: string}>}
 */
export async function submitBooking(payload) {
  // Guard against a malformed payload reaching a real backend later.
  if (!payload?.service?.id || !payload?.contact?.phone) {
    return { ok: false, error: 'Some required details are missing. Please review the form.' };
  }

  try {
    /* ─────────────── REPLACE THIS BLOCK WITH YOUR API ───────────────
     *
     *   const res = await fetch('/api/bookings', {
     *     method: 'POST',
     *     headers: { 'Content-Type': 'application/json' },
     *     body: JSON.stringify(payload),
     *   });
     *   if (!res.ok) throw new Error('Request failed');
     *   const { reference } = await res.json();
     *   return { ok: true, reference };
     *
     * ──────────────────────────────────────────────────────────────── */

    // Local stand-in: brief delay so the UI's loading state is honest.
    await new Promise((resolve) => setTimeout(resolve, 900));

    // Keep a copy in the browser so nothing is silently lost pre-backend.
    persistLocally(payload);

    return { ok: true, reference: makeReference() };
  } catch (error) {
    console.error('[submitBooking] failed:', error);
    return {
      ok: false,
      error: 'We could not submit your request just now. Please try WhatsApp instead.',
    };
  }
}

/** Same seam for the shorter "request a callback" form. */
export async function submitCallback({ name, phone, preferredTime }) {
  if (!name || !phone) {
    return { ok: false, error: 'Please provide your name and phone number.' };
  }

  try {
    /* Replace with your API call — see submitBooking above. */
    await new Promise((resolve) => setTimeout(resolve, 700));

    persistLocally({
      type: 'callback',
      name: name.trim(),
      phone: normalisePakistaniPhone(phone),
      preferredTime: preferredTime || 'Any time',
      submittedAt: new Date().toISOString(),
    });

    return { ok: true, reference: makeReference('CB') };
  } catch (error) {
    console.error('[submitCallback] failed:', error);
    return { ok: false, error: 'We could not send that. Please call or WhatsApp us instead.' };
  }
}

/** Human-friendly reference shown on the success screen. */
function makeReference(prefix = 'CC') {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `${prefix}-${stamp}${rand}`;
}

/**
 * Stores submissions in localStorage as a safety net until a real
 * backend exists. Remove once your API is live.
 */
function persistLocally(entry) {
  try {
    const key = 'ccm_submissions';
    const existing = JSON.parse(window.localStorage.getItem(key) || '[]');
    existing.push(entry);
    window.localStorage.setItem(key, JSON.stringify(existing.slice(-50)));
  } catch {
    /* Private mode or storage disabled — not worth failing the submit over. */
  }
}
