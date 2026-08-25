import { cn } from "@/lib/cn";

/**
 * The Oak Academy crest, redrawn as vector art from the team's logo:
 * a mortarboard resting on a shield, with an oak in full fruit inside it.
 * Redrawn rather than traced so it stays crisp at favicon and billboard size.
 */
export function OakMark({
  className,
  title = "Oak Academy crest",
  variant = "crest",
}: {
  className?: string;
  title?: string;
  /** "crest" paints a light shield; "mono" draws it as an outline for dark grounds. */
  variant?: "crest" | "mono";
}) {
  const mono = variant === "mono";
  return (
    <svg viewBox="0 0 64 68" role="img" aria-label={title} className={cn("h-10 w-auto", className)}>
      {/* Mortarboard */}
      <path d="M32 2 61 12.5 32 23 3 12.5 32 2Z" fill="currentColor" />
      <path
        d="M14 17.5v7.2c0 1 .5 1.6 1.4 2.2 3.9 2.6 10 4.1 16.6 4.1s12.7-1.5 16.6-4.1c.9-.6 1.4-1.2 1.4-2.2v-7.2L32 24.6 14 17.5Z"
        fill="currentColor"
        opacity="0.55"
      />
      <path d="M59.4 13.2v10.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="59.4" cy="25.6" r="2.3" fill="currentColor" />

      {/* Shield */}
      <path
        d="M13.5 24.5h37a1.5 1.5 0 0 1 1.5 1.5v14.6c0 12.4-8.9 20.6-19.4 24.2a2.2 2.2 0 0 1-1.4 0C20.7 61.2 12 53 12 40.6V26a1.5 1.5 0 0 1 1.5-1.5Z"
        fill={mono ? "none" : "white"}
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Oak canopy */}
      <g fill="currentColor">
        <circle cx="32" cy="34" r="5.1" />
        <circle cx="24.6" cy="37.2" r="4.4" />
        <circle cx="39.4" cy="37.2" r="4.4" />
        <circle cx="27.6" cy="31.4" r="3.7" />
        <circle cx="36.4" cy="31.4" r="3.7" />
        <circle cx="21.4" cy="42.2" r="3.5" />
        <circle cx="42.6" cy="42.2" r="3.5" />
        <circle cx="28.2" cy="42" r="3.9" />
        <circle cx="35.8" cy="42" r="3.9" />
      </g>

      {/* Fruit */}
      <g fill={mono ? "currentColor" : "var(--color-gold-400, #E8B23A)"} opacity={mono ? 0.5 : 1}>
        <circle cx="25.2" cy="33.6" r="1.5" />
        <circle cx="38.8" cy="33.6" r="1.5" />
        <circle cx="32" cy="29.6" r="1.5" />
        <circle cx="22.2" cy="39.4" r="1.4" />
        <circle cx="41.8" cy="39.4" r="1.4" />
        <circle cx="32" cy="39.2" r="1.4" />
      </g>

      {/* Trunk and roots */}
      <path
        d="M32 39v13m0-6.4c-2.6-1.4-4.4-3-5.6-5.2M32 45.6c2.6-1.4 4.4-3 5.6-5.2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path d="M24 53.4c3.4-2.2 5.8-2.2 8-2.2s4.6 0 8 2.2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function OakLogo({
  className,
  tone = "dark",
  compact = false,
}: {
  className?: string;
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <OakMark
        variant={tone === "light" ? "mono" : "crest"}
        className={cn("h-9 w-auto shrink-0", tone === "light" ? "text-white" : "text-oak-700")}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-semibold tracking-tight",
            tone === "light" ? "text-white" : "text-oak-900",
          )}
        >
          Oak Academy
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.22em]",
              tone === "light" ? "text-oak-200" : "text-oak-600",
            )}
          >
            Tutors
          </span>
        )}
      </span>
    </span>
  );
}
