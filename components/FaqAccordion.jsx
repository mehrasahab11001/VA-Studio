"use client";

import { useState } from "react";

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list" data-stagger>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div className={`faq-item card ${isOpen ? "is-open" : ""}`} key={item.q}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
            >
              <span>{item.q}</span>
              <span className="faq-plus" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
            <div className="faq-panel" aria-hidden={!isOpen}>
              <div className="faq-panel-inner">
                <p className="muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
