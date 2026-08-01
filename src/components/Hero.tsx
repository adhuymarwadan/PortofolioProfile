import { motion } from "framer-motion";
import { content } from "../content";
import { fadeUp, staggerContainer } from "../lib/motion";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-start justify-center px-6 pt-20"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16"
      >
        <div>
          <motion.p
            variants={fadeUp}
            className="mb-4 font-mono text-sm text-accent"
          >
            $ whoami
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-5xl font-medium tracking-tight text-ink sm:text-6xl md:text-7xl"
          >
            {content.name}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl font-mono text-lg text-body sm:text-xl"
          >
            <motion.span
              className="inline-block overflow-hidden whitespace-nowrap align-bottom"
              initial={{ width: 0 }}
              animate={{ width: `${content.tagline.length}ch` }}
              transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
            >
              {content.tagline}
            </motion.span>
            <motion.span
              aria-hidden="true"
              className="ml-1 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] bg-accent align-middle"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                times: [0, 0.5, 0.5, 1],
                ease: "linear",
              }}
            />
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 font-mono text-sm text-muted">
            <span className="text-accent">&gt;</span> {content.credential}
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex gap-4 font-mono text-sm"
          >
            <a
              href="#projects"
              className="rounded border border-accent px-5 py-2.5 font-medium text-accent transition-colors duration-200 hover:bg-accent hover:text-bg"
            >
              view projects
            </a>
            <a
              href="#contact"
              className="rounded border border-border px-5 py-2.5 font-medium text-body transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              get in touch
            </a>
          </motion.div>
          <motion.p variants={fadeUp} className="mt-6 font-mono text-xs text-muted">
            {content.stack.join(" · ")}
          </motion.p>
        </div>

        <motion.img
          variants={fadeUp}
          src={content.heroImage.src}
          alt={content.heroImage.alt}
          width={638}
          height={850}
          className="w-44 rounded-lg border border-border sm:w-56 md:w-64 lg:w-72"
        />
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute inset-x-0 bottom-8 mx-auto w-fit text-muted transition-colors duration-200 hover:text-accent"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </motion.a>
    </section>
  );
}
