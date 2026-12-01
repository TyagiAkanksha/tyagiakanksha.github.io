import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="text-[30px] font-medium">This page doesn&apos;t exist.</h1>
      <p className="mt-4 text-[19px] leading-[1.65] text-muted">
        The link may be outdated. Try the{" "}
        <Link href="/projects" className="link text-fg">
          projects
        </Link>{" "}
        or go{" "}
        <Link href="/" className="link text-fg">
          home
        </Link>
        .
      </p>
    </div>
  );
}
