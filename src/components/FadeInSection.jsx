// components/FadeInSection.jsx
import { motion } from "framer-motion";

const FadeInSection = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};

export default FadeInSection;
