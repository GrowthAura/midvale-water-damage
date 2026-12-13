// Contact request form (P2-3 fix 2026-11-12; FormSubmit wiring
// 2026-12-13 per owner docx Edit 1: the "does not send on this preview
// site" note is gone and the form actually sends).
// Fields + labels EXACTLY from the Contact tab ("Request Form Fields"
// list); submit button text verbatim "[Send My Request]".
// Delivery: FormSubmit to the owner's email. ACTIVATION (owner step
// after deploy): FormSubmit requires one live submit + clicking the
// "Activate Form" email before messages deliver; until then the AJAX
// endpoint answers with an error and the form honestly tells the
// visitor to call instead of pretending to send.
// No-JS fallback: the plain form POSTs to FormSubmit directly.
"use client";

import { useState } from "react";
import { SITE } from "@/lib/content";
import { TEL_HREF } from "@/components/site";

const FORMSUBMIT_EMAIL = "noorullahchhachher3@gmail.com";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("sending");
    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`,
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        },
      );
      const json = (await res.json().catch(() => null)) as {
        success?: string | boolean;
      } | null;
      if (res.ok && (json?.success === "true" || json?.success === true)) {
        setState("sent");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  return (
    <section className="contact-form" aria-label="Request form">
      {state === "sent" ? (
        <p className="form-sent">
          Thanks, your request was sent. We will call you back. For the
          fastest help, call <a href={TEL_HREF}>{SITE.phoneDisplay}</a>{" "}
          any hour.
        </p>
      ) : (
        <form
          action={`https://formsubmit.co/${FORMSUBMIT_EMAIL}`}
          method="POST"
          onSubmit={handleSubmit}
        >
          <input
            type="hidden"
            name="_subject"
            value="Midvale water damage request"
          />
          <p>
            <label htmlFor="cf-name">Name</label>
            <input id="cf-name" name="name" type="text" autoComplete="name" required />
          </p>
          <p>
            <label htmlFor="cf-phone">Phone number</label>
            <input id="cf-phone" name="phone" type="tel" autoComplete="tel" required />
          </p>
          <p>
            <label htmlFor="cf-address">Address or ZIP code</label>
            <input id="cf-address" name="address" type="text" autoComplete="postal-code" />
          </p>
          <p>
            <label htmlFor="cf-what">What happened (short description)</label>
            <textarea id="cf-what" name="what-happened" rows={3} />
          </p>
          <fieldset>
            <legend>Is the water still running?</legend>
            <span className="radio-row">
              <label>
                <input type="radio" name="water-running" value="Yes" /> Yes
              </label>
              <label>
                <input type="radio" name="water-running" value="No" /> No
              </label>
              <label>
                <input type="radio" name="water-running" value="Not sure" /> Not sure
              </label>
            </span>
          </fieldset>
          <p>
            <label htmlFor="cf-best-time">Best time to call</label>
            <input id="cf-best-time" name="best-time" type="text" />
          </p>
          {state === "error" ? (
            <p className="form-error" role="alert">
              The form could not send just now. Please call{" "}
              <a href={TEL_HREF}>{SITE.phoneDisplay}</a> and a crew will be
              dispatched right away.
            </p>
          ) : null}
          <button
            type="submit"
            className="btn btn-help"
            disabled={state === "sending"}
          >
            [Send My Request]
          </button>
        </form>
      )}
    </section>
  );
}
