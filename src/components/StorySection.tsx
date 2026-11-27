import { motion } from "framer-motion";
import { ASSETS } from "@/data/portfolio";

const CHAPTERS = [
  {
    kicker: "Chapter 01",
    title: "Curiosity that wouldn't switch off",
    image: ASSETS.patioPortrait,
    alt: "Bright Eduful smiling on a patio in a green quarter-zip",
    caption: "Accra, Ghana",
    paragraphs: [
      "It started with taking things apart: networks, websites, and the systems everyone else assumed just worked. I wanted to know how they broke, and who was watching when they did.",
      "That curiosity became a craft. Through Kali Linux, OSINT and long nights in SIEM dashboards, I learned that security isn't a product you buy. It's a habit you build.",
    ],
  },
  {
    kicker: "Chapter 02",
    title: "From defender to builder",
    image: ASSETS.aboutPortrait,
    alt: "Bright Eduful in a tailored navy blazer",
    caption: "Co-Founder, Synthxos",
    paragraphs: [
      "Simulations with Commonwealth Bank and JPMorgan Chase showed me how real organisations hunt threats and recover from incidents. I wanted to build products that start secure, instead of patching them later.",
      "So I co-founded Synthxos: a studio where product vision, clean engineering and a security-first mindset ship together, for teams who can't afford to get it wrong.",
    ],
  },
] as const;

export function StorySection() {
  return (
    <section id="story" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-primary">My story</p>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            The person behind the work
          </h2>
        </motion.div>

        <div className="space-y-32 sm:space-y-48">
          {CHAPTERS.map((ch, i) => {
            const flip = i % 2 === 1;
            return (
              <div
                key={ch.kicker}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
              >
                <motion.figure
                  initial={{ opacity: 0, x: flip ? 60 : -60, scale: 0.96 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative mx-auto w-full max-w-md ${flip ? "lg:order-2" : ""}`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute -inset-4 rounded-[2rem] border border-primary/25 ${flip ? "translate-x-4 translate-y-4" : "-translate-x-4 translate-y-4"}`}
                  />
                  <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl">
                    <img
                      src={ch.image}
                      alt={ch.alt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background/90 to-transparent" />
                    <figcaption className="glass-pill absolute bottom-4 left-4 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-foreground">
                      {ch.caption}
                    </figcaption>
                  </div>
                </motion.figure>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  className={flip ? "lg:order-1" : ""}
                >
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-primary">{ch.kicker}</p>
                  <h3 className="font-heading mt-3 text-2xl font-bold text-foreground sm:text-4xl">
                    {ch.title}
                  </h3>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
                    {ch.paragraphs.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
