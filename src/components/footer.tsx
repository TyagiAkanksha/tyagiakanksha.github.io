import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-8 text-[14px] text-faint">
      © {new Date().getFullYear()} {site.name} · <ThemeToggle />
    </footer>
  );
}
