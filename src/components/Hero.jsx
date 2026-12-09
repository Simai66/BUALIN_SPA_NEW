import { motion as Motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Transform scroll progress to opacity and blur
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.25]);
  const blur = useTransform(scrollYProgress, [0, 0.5], [0, 16]);

  // Spring animation config
  const springConfig = {
    type: "spring",
    stiffness: 100,
    damping: 30,
    mass: 2,
    restDelta: 0.001
  };

  return (
    <section ref={ref} className="relative bg-white pt-24">
      <Motion.div 
        className="container-w min-h-[60vh] flex flex-col items-center justify-center text-center py-16"
        style={{ opacity, filter: useTransform(blur, (value) => `blur(${value}px)`) }}
      >
        <Motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...springConfig, delay: 0.5 }}
          className="text-4xl md:text-5xl font-playfair text-ink"
        >
          Thai Massage in Leopold
        </Motion.h1>
        <Motion.p
          initial={{ opacity: 0, y: 40, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...springConfig, delay: 0.8 }}
          className="mt-4 max-w-2xl text-lg text-ink/80"
        >
          Book a traditional Thai, relaxation or combination massage at our studio on Bellarine Highway.
        </Motion.p>
        <Motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...springConfig, delay: 1 }}
          className="mt-8"
        >
          <a
            href="https://app.squareup.com/appointments/book/5btap1cnsywghf/L78WC3SYY14NQ/start"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Schedule a Session
          </a>
        </Motion.div>
      </Motion.div>
    </section>
  );
}