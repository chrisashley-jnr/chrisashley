export default function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-xs font-medium text-quiet mb-3">
      {children}
      <span className="flex-1 border-t border-dotted border-rule" />
    </h2>
  );
}
