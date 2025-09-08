import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const headingFont = { fontFamily: "'Montserrat', 'Nunito', sans-serif" };
const textFont = { fontFamily: "'Open Sans', sans-serif" };

export default function HowBigleeWorks() {
  const items = [
    {
      title: "Personalised Plans",
      description:
        "After learning about your goals, lifestyle and fitness level, I design custom workout routines and meal plans. No generic templates – everything is tailored for you.",
      bg: "bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 text-blue-900",
    },
    {
      title: "Daily Guidance",
      description:
        "Every day you receive structured sessions with exercise cues, nutrition targets and reminders to wind down and recover. Your daily plan and pep talk – delivered.",
      bg: "bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white",
    },
    {
      title: "24×7 WhatsApp Support",
      description:
        "Need help at 10 PM or motivation at 6 AM? I’m available around the clock to answer questions, adapt your program or simply give you a boost.",
      bg: "bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white",
    },
    {
      title: "Holistic Coaching",
      description:
        "Beyond reps and meals, I guide you through mobility, mindfulness and recovery. Feeling anxious? I’ll lead you through a breathing exercise. Sore? I’ll recommend stretches or rest.",
      bg: "bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 text-blue-900",
    },
    {
      title: "Progress Tracking",
      description:
        "Your workouts, nutrition, energy and mood are tracked, and your plan evolves as you do. Milestones are celebrated; struggles are addressed – we grow together.",
      bg: "bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white",
    },
    {
      title: "Medical Adaptability",
      description:
        "Upload blood reports or MRI scans to receive simplified summaries and automatic adjustments to your plan, ensuring your program aligns with your health.",
      bg: "bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  const prevSlide = () => setIndex((prev) => (prev - 1 + items.length) % items.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % items.length);

  // Motion values for slight interactive 3D effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 18 });

  const rotateY = useTransform(springX, (v) => v * 10);
  const rotateX = useTransform(springY, (v) => -v * 6);
  const translateX = useTransform(springX, (v) => v * -30);
  const translateY = useTransform(springY, (v) => v * -20);
  const scale = useTransform(springX, (v) => 1 + Math.abs(v) * 0.02);

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }
  function handleLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      className="relative w-full h-screen overflow-hidden bg-blue-50"
      style={{ perspective: 1200 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src="/work.jpg"
          alt="Biglee AI Works"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none rounded"
          initial={{ opacity: 0, scale: 1.06, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 1.06, x: -40 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{ rotateY, rotateX, x: translateX, y: translateY, scale }}
        />
      </AnimatePresence>

      <div className="absolute top-10 w-full z-20 text-center px-4">
        <h1
          className="text-3xl md:text-4xl font-extrabold tracking-wide text-blue-600 drop-shadow-lg"
          style={headingFont}
        >
          How Biglee AI Works
        </h1>
      </div>

      <div className="relative z-30 h-full flex items-end justify-start px-6 md:px-12 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5 }}
            className={`w-72 h-72 md:w-76 md:h-76 p-6 md:p-8 rounded-lg shadow-2xl overflow-auto backdrop-blur-sm border-2 ${items[index].bg} border-blue-500`}
            aria-live="polite"
            style={textFont}
          >
            <h2
              className="text-xl md:text-2xl font-bold mb-3 md:mb-4"
              style={headingFont}
            >
              {items[index].title}
            </h2>
            <p className="text-sm md:text-base leading-relaxed">{items[index].description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={prevSlide}
        aria-label="Previous"
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 bg-blue-400/20 text-blue-400 p-3 rounded-full hover:bg-blue-400 hover:text-white z-40"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next"
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 bg-blue-400/20 text-blue-400 p-3 rounded-full hover:bg-blue-400 hover:text-white z-40"
      >
        <ChevronRight size={22} />
      </button>

      <div className="absolute bottom-6 w-full flex justify-center gap-2 z-40">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition ${
              index === i ? "bg-blue-400" : "bg-blue-400/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}


