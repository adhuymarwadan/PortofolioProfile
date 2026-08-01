import { motion } from "framer-motion";
import { content } from "../content";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="font-mono text-sm text-accent"
        >
          $ experience
        </motion.h2>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-8 space-y-8"
        >
          {content.experience.map((job) => (
            <motion.li
              key={job.company}
              variants={fadeUp}
              className="list-none rounded-lg border border-border bg-surface p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-medium text-ink">
                  {job.role} <span className="text-muted">@ {job.company}</span>
                </h3>
                <p className="font-mono text-xs text-muted">{job.period}</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-body">
                {job.description}
              </p>
              {job.certificateUrl && (
                <a
                  href={job.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-mono text-xs text-accent underline underline-offset-4 hover:text-ink"
                >
                  view certificate →
                </a>
              )}
              <div
                className={`mt-5 grid grid-cols-2 gap-2 ${
                  job.images.length >= 4
                    ? "sm:grid-cols-4"
                    : job.images.length === 3
                      ? "sm:grid-cols-3"
                      : "sm:grid-cols-2"
                }`}
              >
                {job.images.map((image) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    width={400}
                    height={300}
                    className={`w-full rounded object-cover ${
                      job.imageAspect === "portrait"
                        ? "aspect-[3/4]"
                        : "aspect-[4/3]"
                    }`}
                  />
                ))}
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {content.certifications.length > 0 && (
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="mt-6 space-y-2"
          >
            {content.certifications.map((cert) => (
              <motion.li
                key={cert.title}
                variants={fadeUp}
                className="flex list-none flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-lg border border-border bg-surface px-5 py-4"
              >
                <p className="text-sm text-body">
                  <span className="text-ink">{cert.title}</span>{" "}
                  <span className="text-muted">— {cert.issuer}</span>
                </p>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent underline underline-offset-4 hover:text-ink"
                >
                  {cert.date} · view →
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </section>
  );
}
