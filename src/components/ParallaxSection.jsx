// components/ParallaxSection.jsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const ParallaxSection = ({ image, height = "100vh", children }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Move image slower than scroll
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{ height }}
    >
      {/* Parallax Background */}
      <motion.img
        src={image}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ y }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Foreground Content */}
      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
};

export default ParallaxSection;
