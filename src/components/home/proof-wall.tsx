import Image from "next/image";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { proofImages } from "@/lib/content";

/**
 * Screenshots of real parent messages. Deliberately shown as-is rather than
 * retyped — the imperfection is the point, and parents recognise it instantly.
 */
export function ProofWall() {
  return (
    <Section tone="cream" className="grain">
      <Container>
        <SectionHeading
          eyebrow="Straight from the group chat"
          title={<>Unfiltered, unedited, and lightly redacted.</>}
          lead="We could have retyped these into neat quote cards. We would rather you saw them exactly as they arrived."
        />

        <RevealGroup
          className="mt-14 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4"
          stagger={0.06}
        >
          {proofImages.map((image) => (
            <RevealItem key={image.src} className="break-inside-avoid">
              <div className="overflow-hidden rounded-2xl border border-oak-900/8 bg-white shadow-soft transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-lift">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={760}
                  height={0}
                  sizes="(max-width: 768px) 45vw, (max-width: 1024px) 30vw, 22vw"
                  className="h-auto w-full"
                  style={{ height: "auto" }}
                />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
