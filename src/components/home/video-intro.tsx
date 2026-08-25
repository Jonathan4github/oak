import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { VideoPlayer } from "@/components/ui/video-player";
import { videos } from "@/lib/content";

export function VideoIntro() {
  const [lead, ...rest] = videos;

  return (
    <Section tone="white">
      <Container>
        <SectionHeading
          eyebrow="Video introduction"
          title={<>See who will be teaching your child.</>}
          lead="A minute with us tells you more than any brochure. Nothing loads until you press play."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <VideoPlayer
              src={lead.src}
              poster={lead.poster}
              title={lead.title}
              caption={lead.caption}
              aspect="aspect-square lg:aspect-[4/3]"
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {rest.map((video, i) => (
              <Reveal key={video.src} delay={0.1 + i * 0.08}>
                <VideoPlayer
                  src={video.src}
                  poster={video.poster}
                  title={video.title}
                  caption={video.caption}
                  aspect="aspect-[4/5] lg:aspect-[16/10]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
