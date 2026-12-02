import { notFound } from "next/navigation";

// With no root layout, a URL that matches no page (for example /en/typo) would get Next's plain
// built-in 404. This catch-all sends it to app/[locale]/not-found.tsx, so visitors see the branded
// page with the header and footer. It is the approach the next-intl docs recommend.
export default function CatchAllPage() {
  notFound();
}
