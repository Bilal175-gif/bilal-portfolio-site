type PageIntroProps = {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ index, eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="page-intro">
      <div className="page-intro__meta" data-hero-meta>
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <h1 data-hero-meta>{title}</h1>
      <p data-hero-meta>{description}</p>
    </header>
  );
}
