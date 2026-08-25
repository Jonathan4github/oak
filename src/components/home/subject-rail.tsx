import { subjects } from "@/lib/content";

/** Infinite subject marquee — a fast, scannable answer to "do you teach X?" */
export function SubjectRail() {
  const loop = [...subjects, ...subjects];

  return (
    <div className="marquee-paused relative overflow-hidden border-y border-oak-900/8 bg-white py-5">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent"
      />
      <div className="flex w-max animate-marquee items-center gap-3" style={{ ["--marquee-duration" as string]: "48s" }}>
        {loop.map((subject, i) => (
          <span
            key={`${subject}-${i}`}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[0.95rem] font-medium text-ink-muted"
          >
            {subject}
            <span className="h-1 w-1 rounded-full bg-gold-400" aria-hidden />
          </span>
        ))}
      </div>
      <span className="sr-only">
        Subjects taught at Oak Academy: {subjects.join(", ")}.
      </span>
    </div>
  );
}
