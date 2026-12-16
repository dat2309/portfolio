import Image from "next/image";
import { FaArrowDown, FaArrowUpRightFromSquare, FaLocationDot } from "react-icons/fa6";
import portrait from "../../../public/images/avt.jpg";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="hero-surface border-b border-white/10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-28 sm:pt-36 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pb-24">
        <div>
          <p className="flex items-center gap-2 text-sm text-text-dark-secondary">
            <FaLocationDot className="text-primary-light" aria-hidden="true" />
            {profile.location}
          </p>
          <h1 className="mt-5 font-heading text-[clamp(3rem,8vw,6.25rem)] font-bold leading-[0.97] tracking-[-0.075em]">
            {profile.name}
          </h1>
          <p className="mt-6 font-heading text-2xl font-medium text-primary-light sm:text-3xl">
            Fullstack &amp; Mobile Developer
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-text-dark-secondary sm:text-lg">
            I build web apps with React, mobile apps with React Native, and the NestJS services that connect them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-3 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:brightness-110">
              View projects <FaArrowDown aria-hidden="true" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold hover:bg-white/5">
              Get in touch <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="relative aspect-[5/4] w-full max-w-md justify-self-center overflow-hidden rounded-[2rem] border border-white/10 bg-bg-dark-secondary lg:aspect-[4/5]">
          <Image
            src={portrait}
            alt={profile.name}
            fill
            sizes="(min-width: 1024px) 420px, (min-width: 500px) 448px, 90vw"
            className="object-cover"
            priority
            placeholder="blur"
          />
        </div>
      </div>
    </section>
  );
}
