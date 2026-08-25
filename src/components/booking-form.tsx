"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2, MessageCircle, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { curricula, services, subjects } from "@/lib/content";
import { cn } from "@/lib/cn";

/* -------------------------------------------------------------------------- */
/* Field definitions                                                          */
/* -------------------------------------------------------------------------- */

const grades = [
  "Pre-K", "Kindergarten", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6",
  "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12",
];

const challengeOptions = [
  "Reading & decoding", "Reading comprehension", "Writing & composition", "Spelling",
  "Handwriting", "Number confidence", "Problem solving", "Focus & attention",
  "Confidence & anxiety", "Exam technique", "Homework battles", "No specific difficulty — stretching",
];

const timeSlots = [
  "Weekday mornings", "Weekday afternoons", "Weekday evenings (after school)",
  "Saturday mornings", "Saturday afternoons", "Flexible — let's discuss",
];

const frequencies = ["Once a week", "Twice a week", "Three times a week", "Intensive / daily", "Not sure yet"];

const tutorPreferences = [
  "No preference — match the best fit",
  "Female tutor",
  "Male tutor",
  "A specialist in my child's exam board",
  "I have a specific tutor in mind",
];

const heardFromOptions = ["Instagram", "Facebook", "WhatsApp", "A friend or family member", "Google search", "My child's school", "Other"];

const intentLabels: Record<string, string> = {
  consultation: "Free consultation",
  experience: "Free Oak Experience session",
  tutor: "Tutor matching",
};

type FormState = {
  intent: string;
  childName: string;
  childAge: string;
  grade: string;
  curriculum: string;
  services: string[];
  subjects: string[];
  challenges: string[];
  challengeNotes: string;
  preferredTime: string;
  preferredDays: string;
  frequency: string;
  tutorPreference: string;
  goals: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  heardFrom: string;
  company: string; // honeypot
};

const initialState: FormState = {
  intent: "consultation",
  childName: "",
  childAge: "",
  grade: "",
  curriculum: "",
  services: [],
  subjects: [],
  challenges: [],
  challengeNotes: "",
  preferredTime: "",
  preferredDays: "",
  frequency: "",
  tutorPreference: "",
  goals: "",
  parentName: "",
  parentEmail: "",
  parentPhone: "",
  heardFrom: "",
  company: "",
};

const steps = [
  { title: "Your child", hint: "So we know who we are teaching." },
  { title: "The support needed", hint: "Where things are getting stuck." },
  { title: "Scheduling", hint: "When lessons would actually work." },
  { title: "Goals & contact", hint: "What success looks like, and how to reach you." },
];

/* -------------------------------------------------------------------------- */
/* Field primitives                                                           */
/* -------------------------------------------------------------------------- */

const fieldBase =
  "w-full rounded-2xl border border-oak-900/12 bg-white px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-ink-muted/55 transition-colors focus:border-oak-600 focus:outline-none focus:ring-2 focus:ring-oak-600/15";

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <span className="mb-2 block text-[0.82rem] font-semibold text-oak-900">
      {children}
      {required && <span className="ml-1 text-gold-600">*</span>}
    </span>
  );
}

function Field({
  label,
  required,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <Label required={required}>{label}</Label>
      {children}
    </label>
  );
}

function ChipGroup({
  options,
  selected,
  onToggle,
  multi = true,
  columns,
}: {
  options: readonly string[];
  selected: string | string[];
  onToggle: (value: string) => void;
  multi?: boolean;
  columns?: boolean;
}) {
  const isSelected = (value: string) =>
    multi ? (selected as string[]).includes(value) : selected === value;

  return (
    <div className={cn("flex flex-wrap gap-2", columns && "sm:grid sm:grid-cols-2")}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onToggle(option)}
          aria-pressed={isSelected(option)}
          className={cn(
            "rounded-full border px-4 py-2.5 text-left text-[0.87rem] font-medium transition-all duration-250",
            isSelected(option)
              ? "border-oak-700 bg-oak-700 text-white shadow-[0_8px_20px_-10px_rgba(11,96,53,0.8)]"
              : "border-oak-900/12 bg-white text-ink-muted hover:border-oak-600/45 hover:text-oak-800",
          )}
        >
          {isSelected(option) && <Check className="mr-1.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden />}
          {option}
        </button>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Form                                                                       */
/* -------------------------------------------------------------------------- */

export function BookingForm() {
  const params = useSearchParams();
  const reduced = useReducedMotion();

  const presetIntent = params.get("intent") ?? "consultation";
  const presetService = params.get("service");

  const [form, setForm] = useState<FormState>(() => ({
    ...initialState,
    intent: presetIntent in intentLabels ? presetIntent : "consultation",
    services: presetService ? [services.find((s) => s.slug === presetService)?.title ?? ""].filter(Boolean) : [],
  }));

  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleIn = (key: "services" | "subjects" | "challenges") => (value: string) =>
    setForm((prev) => {
      const list = prev[key];
      return {
        ...prev,
        [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
      };
    });

  /** Each step gates the next so we never collect a half-useful enquiry. */
  const stepValid = useMemo(() => {
    switch (step) {
      case 0:
        return Boolean(form.childAge.trim() && form.grade);
      case 1:
        return form.services.length > 0 || form.subjects.length > 0 || form.challenges.length > 0;
      case 2:
        return Boolean(form.preferredTime);
      case 3:
        return Boolean(form.parentName.trim() && form.parentPhone.trim());
      default:
        return false;
    }
  }, [step, form]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!stepValid || status === "sending") return;

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, intent: intentLabels[form.intent] ?? form.intent }),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        setError(result.error ?? "Something went wrong. Please try again, or message us on WhatsApp.");
        setStatus("idle");
        return;
      }

      setWhatsappUrl(result.whatsappUrl);
      setStatus("done");
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    } catch {
      setError("We couldn't reach the server. Please message us on WhatsApp instead — we'll pick it up right away.");
      setStatus("idle");
    }
  }

  /* ------------------------------ Success state ----------------------------- */
  if (status === "done") {
    return (
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={reduced ? undefined : { opacity: 1, y: 0 }}
        className="rounded-5xl border border-oak-900/8 bg-white p-8 text-center shadow-lift sm:p-14"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-oak-100 text-oak-700">
          <PartyPopper className="h-7 w-7" aria-hidden />
        </span>
        <h2 className="mt-7 font-display text-[1.9rem] leading-tight font-semibold text-oak-950 sm:text-[2.3rem]">
          Thank you, {form.parentName.split(" ")[0] || "and welcome"}.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-pretty-body leading-relaxed text-ink-muted">
          We have your details. Our admin team reviews every enquiry personally and will be in touch — we aim to
          match your child with the right tutor within 48 hours.
        </p>
        <p className="mx-auto mt-4 max-w-lg text-[0.92rem] leading-relaxed text-ink-muted">
          Want to skip the wait? Send the summary straight to our admin on WhatsApp and we can start the
          conversation now.
        </p>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 font-semibold text-white shadow-lift transition-transform hover:scale-[1.03]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            Send my summary on WhatsApp
          </a>
        )}

        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setStep(0);
            setStatus("idle");
            setWhatsappUrl(null);
          }}
          className="mt-8 block w-full text-sm font-medium text-ink-muted underline-offset-4 transition-colors hover:text-oak-700 hover:underline"
        >
          Enrol another child
        </button>
      </motion.div>
    );
  }

  /* -------------------------------- The form -------------------------------- */
  return (
    <form onSubmit={handleSubmit} className="rounded-5xl border border-oak-900/8 bg-white shadow-lift">
      {/* Progress */}
      <div className="border-b border-oak-900/8 px-6 py-6 sm:px-10 sm:py-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-oak-600">
              Step {step + 1} of {steps.length}
            </p>
            <h2 className="mt-2 font-display text-[1.5rem] leading-tight font-semibold text-oak-950 sm:text-[1.75rem]">
              {steps[step].title}
            </h2>
            <p className="mt-1 text-[0.88rem] text-ink-muted">{steps[step].hint}</p>
          </div>
          <span className="hidden shrink-0 rounded-full bg-oak-100 px-4 py-2 text-[0.78rem] font-semibold text-oak-700 sm:block">
            {intentLabels[form.intent]}
          </span>
        </div>

        <div className="mt-6 flex gap-1.5" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={steps.length}>
          {steps.map((s, i) => (
            <span key={s.title} className="h-1.5 flex-1 overflow-hidden rounded-full bg-oak-900/10">
              <motion.span
                className="block h-full rounded-full bg-oak-600"
                initial={false}
                animate={{ width: i <= step ? "100%" : "0%" }}
                transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={reduced ? undefined : { opacity: 0, x: 20 }}
            animate={reduced ? undefined : { opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {step === 0 && (
              <>
                <div>
                  <Label>What would you like to book?</Label>
                  <ChipGroup
                    options={Object.values(intentLabels)}
                    selected={intentLabels[form.intent]}
                    multi={false}
                    onToggle={(value) => {
                      const key = Object.keys(intentLabels).find((k) => intentLabels[k] === value);
                      if (key) set("intent", key);
                    }}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Child's first name">
                    <input
                      className={fieldBase}
                      value={form.childName}
                      onChange={(e) => set("childName", e.target.value)}
                      placeholder="e.g. Ada"
                      autoComplete="off"
                    />
                  </Field>
                  <Field label="Child's age" required>
                    <input
                      className={fieldBase}
                      value={form.childAge}
                      onChange={(e) => set("childAge", e.target.value)}
                      placeholder="e.g. 8"
                      inputMode="numeric"
                      required
                    />
                  </Field>
                </div>

                <div>
                  <Label required>Grade / year group</Label>
                  <ChipGroup options={grades} selected={form.grade} multi={false} onToggle={(v) => set("grade", v)} />
                </div>

                <div>
                  <Label>Curriculum</Label>
                  <ChipGroup
                    options={curricula}
                    selected={form.curriculum}
                    multi={false}
                    onToggle={(v) => set("curriculum", v)}
                  />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div>
                  <Label>Which programme are you interested in?</Label>
                  <ChipGroup
                    options={services.map((s) => s.title)}
                    selected={form.services}
                    onToggle={toggleIn("services")}
                  />
                </div>

                <div>
                  <Label>Subjects your child needs support with</Label>
                  <ChipGroup options={subjects} selected={form.subjects} onToggle={toggleIn("subjects")} />
                </div>

                <div>
                  <Label>Where is your child getting stuck?</Label>
                  <ChipGroup options={challengeOptions} selected={form.challenges} onToggle={toggleIn("challenges")} />
                </div>

                <Field label="Anything else we should know?">
                  <textarea
                    className={cn(fieldBase, "min-h-28 resize-y")}
                    value={form.challengeNotes}
                    onChange={(e) => set("challengeNotes", e.target.value)}
                    placeholder="Reports, assessments, a diagnosis, something a teacher said — anything that helps us understand your child."
                  />
                </Field>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <Label required>Preferred lesson time</Label>
                  <ChipGroup
                    options={timeSlots}
                    selected={form.preferredTime}
                    multi={false}
                    onToggle={(v) => set("preferredTime", v)}
                    columns
                  />
                </div>

                <Field label="Preferred days (optional)">
                  <input
                    className={fieldBase}
                    value={form.preferredDays}
                    onChange={(e) => set("preferredDays", e.target.value)}
                    placeholder="e.g. Tuesdays and Thursdays"
                  />
                </Field>

                <div>
                  <Label>How often?</Label>
                  <ChipGroup
                    options={frequencies}
                    selected={form.frequency}
                    multi={false}
                    onToggle={(v) => set("frequency", v)}
                  />
                </div>

                <div>
                  <Label>Tutor preference</Label>
                  <ChipGroup
                    options={tutorPreferences}
                    selected={form.tutorPreference}
                    multi={false}
                    onToggle={(v) => set("tutorPreference", v)}
                    columns
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <Field label="What would success look like in six months?">
                  <textarea
                    className={cn(fieldBase, "min-h-32 resize-y")}
                    value={form.goals}
                    onChange={(e) => set("goals", e.target.value)}
                    placeholder="e.g. She reads a chapter book on her own without being asked, and stops saying she's bad at reading."
                  />
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name" required>
                    <input
                      className={fieldBase}
                      value={form.parentName}
                      onChange={(e) => set("parentName", e.target.value)}
                      placeholder="Full name"
                      autoComplete="name"
                      required
                    />
                  </Field>
                  <Field label="Phone / WhatsApp" required>
                    <input
                      className={fieldBase}
                      value={form.parentPhone}
                      onChange={(e) => set("parentPhone", e.target.value)}
                      placeholder="e.g. 0803 123 4567"
                      type="tel"
                      autoComplete="tel"
                      required
                    />
                  </Field>
                </div>

                <Field label="Email address">
                  <input
                    className={fieldBase}
                    value={form.parentEmail}
                    onChange={(e) => set("parentEmail", e.target.value)}
                    placeholder="you@example.com"
                    type="email"
                    autoComplete="email"
                  />
                </Field>

                <div>
                  <Label>How did you hear about us?</Label>
                  <ChipGroup
                    options={heardFromOptions}
                    selected={form.heardFrom}
                    multi={false}
                    onToggle={(v) => set("heardFrom", v)}
                  />
                </div>

                {/* Honeypot — visually and semantically hidden from real users. */}
                <div aria-hidden className="absolute h-px w-px overflow-hidden opacity-0">
                  <label>
                    Company
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company}
                      onChange={(e) => set("company", e.target.value)}
                    />
                  </label>
                </div>

                <p className="text-[0.82rem] leading-relaxed text-ink-muted">
                  We use these details only to match your child with a tutor and to reply to you. We never sell or
                  share them.
                </p>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {error && (
          <p role="alert" className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-[0.88rem] text-red-700">
            {error}
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4 border-t border-oak-900/8 px-6 py-6 sm:px-10">
        <Button
          type="button"
          variant="ghost"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className={cn(step === 0 && "invisible")}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        {step < steps.length - 1 ? (
          <Button type="button" onClick={() => setStep((s) => s + 1)} disabled={!stepValid} size="lg">
            Continue
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        ) : (
          <Button type="submit" disabled={!stepValid || status === "sending"} size="lg">
            {status === "sending" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Sending
              </>
            ) : (
              <>
                Submit enquiry
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </Button>
        )}
      </div>
    </form>
  );
}
