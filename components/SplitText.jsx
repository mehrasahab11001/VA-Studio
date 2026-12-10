import SplitText from "./SplitText";

/**
 * Splits text into masked words (and optionally characters) so GSAP can
 * slide them up. Use immediate=true for above-the-fold page headers.
 */
export default function SplitTextComponent({
  text,
  as: Tag = "span",
  by = "word",
  className = "",
  accent = [],
  scrub = false,
  animate = true,
  immediate = false,
}) {
  const words = text.split(" ");
  const attrs = {};
  if (animate && !scrub) {
    if (immediate) attrs["data-page-split"] = by;
    else attrs["data-split"] = by;
  }
  if (scrub) attrs["data-scrub"] = "";

  return (
    <Tag className={`split ${className}`} aria-label={text} {...attrs}>
      {words.map((w, i) => (
        <span className="word" key={i} aria-hidden="true">
          <span className={`word-inner ${accent.includes(w) ? "grad" : ""}`}>
            {by === "char"
              ? w.split("").map((c, j) => (
                  <span className="char" key={j}>
                    {c}
                  </span>
                ))
              : w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
