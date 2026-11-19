/**
 * Flexible bento grid container for varying-sized cards.
 * Creates a responsive CSS grid with smart card placement.
 */
export function BentoGrid({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-4 sm:gap-5 ${className}`}
      style={{
        gridAutoFlow: "dense",
      }}
    >
      {children}
    </div>
  );
}

/**
 * Individual bento card with optional sizing modifiers.
 * size: "small" (1x1), "medium" (wider), "large" (larger card)
 */
export function BentoCard({
  children,
  size = "small",
  className = "",
}: {
  children: React.ReactNode;
  size?: "small" | "medium" | "large";
  className?: string;
}) {
  const sizeClasses = {
    small: "sm:col-span-1",
    medium: "sm:col-span-2 lg:col-span-1",
    large: "sm:col-span-2 lg:col-span-2",
  };

  return (
    <div
      className={`flex flex-col border border-rule bg-paper p-5 sm:p-6 transition-all hover:border-rule-strong ${sizeClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
}
