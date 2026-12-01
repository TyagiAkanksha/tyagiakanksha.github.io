import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact · Akanksha Tyagi",
    url: "/contact",
    images: ["/og.png"],
  },
};

export default function ContactPage() {
  const links = [
    { href: `mailto:${site.email}`, label: "Email" },
    { href: site.github, label: "GitHub", external: true },
    { href: site.linkedin, label: "LinkedIn", external: true },
    { href: site.resume, label: "Résumé", download: true },
  ];

  return (
    <>
      <h1 className="text-[30px] font-medium leading-tight">Contact</h1>
      <p className="mt-6 text-[19px] leading-[1.65]">
        The best way to reach me is email.
      </p>
      <p className="mt-4 text-[19px]">
        {links.map((l, i) => (
          <span key={l.label}>
            {i > 0 ? <span className="text-faint"> · </span> : null}
            <a
              href={l.href}
              className="link"
              {...(l.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              {...(l.download ? { download: true } : {})}
            >
              {l.label}
            </a>
          </span>
        ))}
      </p>
    </>
  );
}
