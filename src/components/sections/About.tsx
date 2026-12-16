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
        <dl className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
          {profile.funFacts.slice(0, 3).map(({ label, value }) => (
            <div key={label} className="rounded-xl border border-white/10 bg-bg-dark p-4">
              <dt className="text-sm text-text-dark-secondary">{label}</dt>
              <dd className="mt-1 font-heading text-3xl font-bold text-primary-light">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
