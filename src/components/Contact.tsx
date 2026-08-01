import { motion } from "framer-motion";
import { content } from "../content";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="mx-auto max-w-5xl text-center"
      >
        <motion.h2 variants={fadeUp} className="font-mono text-sm text-accent">
          $ contact
        </motion.h2>
        <motion.a
          variants={fadeUp}
          href={`mailto:${content.email}`}
          className="mt-4 inline-block font-mono text-3xl font-medium text-ink transition-colors duration-200 hover:text-accent sm:text-4xl"
        >
          {content.email}
        </motion.a>
        <motion.ul
          variants={fadeUp}
          className="mt-8 flex flex-wrap items-center justify-center gap-6 font-mono text-sm"
        >
          {content.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
              >
                {social.label}
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>
      <footer className="mt-24 border-t border-border pt-8 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} {content.name}
      </footer>
    </section>
  );
}
