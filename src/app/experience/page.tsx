import type { Metadata } from "next";
import { RedirectStub } from "@/components/redirect-stub";

export const metadata: Metadata = {
  title: "Experience",
  robots: { index: false, follow: true },
  alternates: { canonical: "/about" },
};

export default function ExperienceRedirect() {
  return <RedirectStub to="/about" label="the About page" />;
}
