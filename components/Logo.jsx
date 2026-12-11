import Link from "next/link";
import { site } from "@/data/site";

/** Logo sits on a light chip so the dark navy parts stay visible on the dark page. */
export default function Logo({ href = "/", name = true }) {
  return (
    <Link href={href} className="logo" aria-label={`${site.studio} home`}>
      <span className="logo-chip">
        <img src="/logo.png" alt="" width="84" height="58" />
      </span>
      {/* {name && <span className="logo-name">{site.studio}</span>} */}
    </Link>
  );
}
