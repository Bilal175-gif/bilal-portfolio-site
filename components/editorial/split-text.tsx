type SplitTextProps = {
  text: string;
  className?: string;
  decorative?: boolean;
};

export function SplitText({ text, className, decorative = false }: SplitTextProps) {
  return (
    <span
      className={className}
      aria-label={decorative ? undefined : text}
      aria-hidden={decorative || undefined}
      data-split-text
    >
      {Array.from(text).map((character, index) => (
        <span className="split-character" aria-hidden="true" key={`${character}-${index}`}>
          <span data-hero-character>{character === " " ? "\u00a0" : character}</span>
        </span>
      ))}
    </span>
  );
}
