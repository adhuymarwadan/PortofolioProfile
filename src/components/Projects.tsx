import { motion } from "framer-motion";
import { content } from "../content";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";

function slug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="font-mono text-sm text-accent"
        >
          $ ls ./projects
        </motion.h2>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2"
        >
          {content.projects.map((project) => (
            <motion.li key={project.title} variants={fadeUp} className="list-none">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-lg border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_12px_30px_-10px_rgba(255,179,0,0.25)]"
              >
                <img
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  loading="lazy"
                  width={640}
                  height={400}
                  className="aspect-[16/10] w-full object-cover opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                />
                <div className="p-5 text-left">
                  <p className="font-mono text-xs text-muted">
                    ~/{slug(project.title)}
                  </p>
                  <h3 className="mt-1 font-medium text-ink">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded border border-border px-2 py-1 text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-sm font-medium text-accent">
                    {project.linkLabel}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
