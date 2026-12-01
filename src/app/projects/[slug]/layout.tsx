/**
 * Case-study pages share the root layout's header, column and footer.
 * Lives under [slug]/ so it does not wrap the /projects page.
 */
export default function CaseStudyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
