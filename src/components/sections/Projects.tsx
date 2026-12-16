"use client";

import { useState } from "react";
import {
  FaArrowUpRightFromSquare,
  FaCode,
  FaDesktop,
  FaGithub,
  FaLayerGroup,
  FaMobileScreenButton,
  FaServer,
  FaShirt,
  FaWindowMaximize,
} from "react-icons/fa6";
import { projects } from "@/data/projects";
import type { Project } from "@/types";

type Category = "all" | Project["category"];

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
  { key: "desktop", label: "Desktop" },
  { key: "fullstack", label: "Fullstack" },
];

const availableFilters = categories.filter(({ key }) =>
  key === "all" || projects.some((project) => project.category === key),
);

const categoryIcons = {
  web: FaWindowMaximize,
  mobile: FaMobileScreenButton,
  desktop: FaDesktop,
  fullstack: FaLayerGroup,
};

const laundryLayers = [
  { label: "Mobile app", technology: "React Native", icon: FaMobileScreenButton },
  { label: "Web app", technology: "ReactJS", icon: FaWindowMaximize },
  { label: "Backend", technology: "NestJS", icon: FaServer },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const filtered = activeCategory === "all"
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <h2 id="projects-heading" className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Selected projects
          </h2>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-bg-dark-secondary p-1">
            {availableFilters.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-pressed={activeCategory === key}
                onClick={() => setActiveCategory(key)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  activeCategory === key
                    ? "bg-primary text-white"
                    : "text-text-dark-secondary hover:bg-primary/10 hover:text-text-dark-primary"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 && (
          <p role="status" className="rounded-2xl border border-white/10 bg-bg-dark-secondary p-6 text-text-dark-secondary">
            No projects in this category yet.
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const isLaundry = project.id === "laundry";
            const isOneMedic = project.id === "onemedic";
            const Icon = categoryIcons[project.category];

            return (
              <article
                key={project.id}
                className={`overflow-hidden rounded-2xl border border-white/10 bg-bg-dark-secondary ${
                  isLaundry
                    ? "grid sm:col-span-full md:grid-cols-[1fr_1.05fr]"
                    : isOneMedic ? "flex flex-col p-6 sm:col-span-full sm:p-9" : "flex flex-col p-6"
                }`}
              >
                <div className={isLaundry ? "flex flex-col justify-center p-6 sm:p-9" : "flex h-full flex-col"}>
                  <div className="mb-4 flex items-center gap-3 text-sm font-medium text-text-dark-secondary">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary-light">
                      {isLaundry ? <FaShirt aria-hidden="true" /> : <Icon aria-hidden="true" />}
                    </span>
                    {categories.find(({ key }) => key === project.category)?.label}
                    {project.featured && (
                      <span className="ml-auto rounded-md bg-primary/10 px-2 py-1 text-xs text-primary-light">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className={`font-heading font-bold tracking-tight ${isLaundry || isOneMedic ? "text-3xl sm:text-4xl" : "text-xl"}`}>
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-dark-secondary sm:text-base">
                    {project.description}
                  </p>
                  {!isLaundry && (
                    <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2 pt-5">
                      {project.techStack.map((tech) => (
                        <li key={tech} className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-text-dark-secondary">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-primary-light">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                          <FaArrowUpRightFromSquare aria-hidden="true" /> Live demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                          <FaGithub aria-hidden="true" /> Source code
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {isLaundry && (
                  <div className="laundry-surface flex flex-col justify-center border-t border-white/10 p-6 sm:p-9 md:border-l md:border-t-0">
                    <p className="mb-4 flex items-center gap-2 font-mono text-xs text-primary-light">
                      <FaCode aria-hidden="true" /> Technology stack
                    </p>
                    <ul className="grid gap-2.5">
                      {laundryLayers.map(({ label, technology, icon: LayerIcon }) => (
                        <li key={technology} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-white/10 bg-bg-dark-secondary px-4 py-3 text-sm">
                          <LayerIcon className="shrink-0 text-primary-light" aria-hidden="true" />
                          <span className="text-text-dark-secondary">{label}</span>
                          <span className="ml-auto font-semibold">{technology}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
