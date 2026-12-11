"use client";

import { useState } from "react";
import { site } from "@/data/site";
import SplitText from "./SplitText";
import Magnetic from "./Magnetic";

const budgets = ["$1k – $2.5k", "$2.5k – $5k", "$5k+", "Monthly retainer"];

export default function Contact({ standalone = false }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Website development",
    budget: "$2.5k – $5k",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => {
    setSent(false);
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const text = () =>
    `Hi ${site.studio}, I'm ${form.name || "[name]"}.\nService: ${form.service}\nBudget: ${form.budget}\n\n${form.message}\n\nReply to: ${form.email}`;

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    const subject = encodeURIComponent(`New project enquiry: ${form.service}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(text())}`;
  };

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text())}`;

  return (
    <section id="contact" className={standalone ? "section section-tight" : "section"}>
      <div className="container">
        <div className="contact card">
          <div className="contact-copy">
            <div className="eyebrow" data-reveal="fade">Direct enquiry</div>
            <SplitText as="h2" className="h2" text="Tell us what you're building." />
            <p className="muted lead" data-reveal>
              Share your timeline and goals. Both partners review every brief and reply {site.replyTime}.
            </p>

            <div className="contact-cards" data-reveal>
              <a className="contact-channel" href={`mailto:${site.email}`}>
                <small>Email us directly</small>
                <strong>{site.email} ↗</strong>
              </a>
              <a className="contact-channel" href={wa} target="_blank" rel="noopener noreferrer">
                <small>Quick chat</small>
                <strong>Message on WhatsApp ↗</strong>
              </a>
              <div className="contact-channel is-static">
                <small>Current availability</small>
                <strong><span className="dot inline-dot" /> {site.availability}</strong>
              </div>
            </div>
          </div>

          <form className="form" onSubmit={onSubmit} data-reveal="right">
            <div className="form-row">
              <label>
                Your name
                <input required placeholder="Alex Morgan" value={form.name} onChange={set("name")} autoComplete="name" />
              </label>
              <label>
                Email
                <input required type="email" placeholder="alex@company.com" value={form.email} onChange={set("email")} autoComplete="email" />
              </label>
            </div>

            <label>
              What do you need?
              <select value={form.service} onChange={set("service")}>
                <option>Website development</option>
                <option>Social media management</option>
                <option>Both (Website + Socials)</option>
              </select>
            </label>

            {/* <div className="form-group">
              <span className="form-label">Estimated budget</span>
              <div className="budget-pills" role="group" aria-label="Estimated budget">
                {budgets.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`chip ${form.budget === b ? "is-active" : ""}`}
                    aria-pressed={form.budget === b}
                    onClick={() => setForm((f) => ({ ...f, budget: b }))}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div> */}

            <label>
              Project details
              <textarea
                required
                rows="4"
                placeholder="Tell us about your product, target audience, timeline, or links..."
                value={form.message}
                onChange={set("message")}
              />
            </label>

            <div className="form-actions">
              <Magnetic strength={0.2}>
                <button type="submit" className="btn btn-block">Send brief via email</button>
              </Magnetic>
              <a className="btn btn-ghost btn-block" href={wa} target="_blank" rel="noopener noreferrer">
                Send brief on WhatsApp ↗
              </a>
            </div>

            {sent && (
              <div className="form-note" role="status">
                Your email app should open with your brief pre-filled. You can also send directly on WhatsApp above.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
