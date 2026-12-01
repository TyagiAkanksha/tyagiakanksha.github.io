/**
 * Legacy-URL redirect stub for static export (GitHub Pages has no server
 * redirects). Three layers:
 *   1. inline script — location.replace() replaces the history entry, so
 *      Back skips the stub and there is no double-navigation;
 *   2. <meta http-equiv="refresh"> — React 19 hoists it into <head>; no-JS
 *      fallback, and Google treats a 0-delay refresh as a permanent redirect;
 *   3. visible link — fallback for everything else.
 * Rendered inside the root layout so next-themes still prevents dark-flash.
 */
export function RedirectStub({ to, label }: { to: string; label: string }) {
  return (
    <div>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(${JSON.stringify(to)})`,
        }}
      />
      <p className="text-[19px] text-muted">
        This page moved.{" "}
        <a href={to} className="link text-fg">
          Continue to {label} →
        </a>
      </p>
    </div>
  );
}
