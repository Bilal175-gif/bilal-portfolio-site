type SectionLabelProps = {
  index: string;
  children: React.ReactNode;
};

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <div className="section-label" data-reveal>
      <span>{index}</span>
      <span>{children}</span>
    </div>
  );
}
