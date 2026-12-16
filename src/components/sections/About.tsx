import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="border-y border-white/10 bg-bg-dark-secondary py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="About Me" />
        <div className="mx-auto max-w-3xl space-y-4 text-base leading-relaxed text-text-dark-secondary">
          {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
