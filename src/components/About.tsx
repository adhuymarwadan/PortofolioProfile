import { motion } from "framer-motion";
import { content } from "../content";
import { fadeUp, viewportOnce } from "../lib/motion";

export function About() {
  return (
    <section id="about" className="px-6 py-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 sm:grid-cols-[200px_1fr]"
      >
        <img
          src={content.photo}
          alt={`Photo of ${content.name}`}
          loading="lazy"
          width={200}
          height={200}
          className="h-40 w-40 rounded-2xl border border-border object-cover sm:h-[200px] sm:w-[200px]"
        />
        <div>
          <h2 className="font-mono text-sm text-accent">$ about</h2>
          <p className="mt-4 text-lg leading-relaxed text-body">
            {content.bio}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
