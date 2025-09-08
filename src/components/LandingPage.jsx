import React from "react";
import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import HowBigleeWorks from "./HowBigleeWorks"; // keep as before
import { Star, Users, Cpu, } from "lucide-react";
import { Menu } from "lucide-react";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import ReadyToTransform from "./ReadyToTransform";
import Testimonials from "./Testimonials";
import WhatIsDigitalTwin from "./WhatIsDigitalTwin";
import WhatIAchieve from "./WhatIAchieve";
import Plans from "./Plans";



// ---- Header Component ----
const headingFont = { fontFamily: "'Montserrat', 'Nunito', sans-serif" };
const textFont = { fontFamily: "'Open Sans', sans-serif" };


export default function LandingPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <HeroSection />
        <MeetBigleeAI />
        <WhatIsDigitalTwin />
        <WhatIAchieve />
        <HowBigleeWorks />
        <Testimonials />
        <BenefitsSection />
        <Plans />
        <ReadyToTransform />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  );
}


 function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo on the left */}
        <div className="flex items-center cursor-pointer">
          <img src="/logo.jpg" alt="Biglee AI Logo" className="h-9 w-9 object-contain mr-2" />
          <span className="font-bold text-xl text-blue-800" style={headingFont}>
            Biglee AI
          </span>
        </div>
        {/* Hamburger menu on the right */}
        <button
          className="sm:hidden p-2 rounded focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <Menu className="w-8 h-8 text-blue-800" />
        </button>
        {/* Desktop nav */}
        <nav className="hidden sm:flex gap-7 items-center">
          <a href="#home" className="text-blue-700 hover:text-blue-900 font-semibold" style={headingFont}>Home</a>
          <a href="#plans-pricing-section" className="text-blue-700 hover:text-blue-900 font-semibold" style={headingFont}>Plans</a>
          <a href="#benefits-section" className="text-blue-700 hover:text-blue-900 font-semibold" style={headingFont}>Benefits</a>
        </nav>
      </div>
      {/* Mobile dropdown */}
      {open && (
        <div className="sm:hidden w-full bg-white border-t shadow-md absolute top-full left-0">
          <nav className="flex flex-col px-6 py-3 gap-2">
            <a href="#home" onClick={() => setOpen(false)} className="py-2 text-blue-700 hover:text-blue-900 font-semibold" style={headingFont}>
              Home
            </a>
            <a href="#plans-pricing-section" onClick={() => setOpen(false)} className="py-2 text-blue-700 hover:text-blue-900 font-semibold" style={headingFont}>
              Plans
            </a>
            <a href="#benefits-section" onClick={() => setOpen(false)} className="py-2 text-blue-700 hover:text-blue-900 font-semibold" style={headingFont}>
              Benefits
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

// ---- Hero Section ----
  function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="bg-white w-full min-h-[60vh] py-10 px-4 flex items-center" id="hero">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row w-full gap-8">
        {/* Left: Text */}
        <div className="w-full md:w-1/2 flex flex-col">
          <motion.h1
            className="font-extrabold text-4xl sm:text-5xl mb-6 text-blue-900"
            style={headingFont}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Transform Your Body &amp; Life <br />with My 24/7 Coaching
          </motion.h1>
          
          <motion.p
            className="text-blue-700 text-lg mb-10 leading-relaxed"
            style={textFont}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Hi, I’m Coach Biglee Murali, and I’m here to help you achieve a life-changing transformation through my Digital Twin health coaching program. Think of it as me with you 24×7—guiding you on workouts, nutrition, stress, sleep, and more.
          </motion.p>
          
          <motion.button
            onClick={() => navigate("/ready-to-transform")}
            className="px-8 py-3 rounded-lg font-bold shadow-xl text-lg bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition self-start"
            style={headingFont}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            Start Your Transformation
          </motion.button>
        </div>

        {/* Right: Image, transitions after text */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center order-last md:order-none mt-8 md:mt-0"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 1.0, ease: "easeOut" }}
        >
          <img
            src="/hero.jpg"
            alt="Fitness Trainer"
            className="rounded-xl shadow-2xl object-cover w-full max-w-lg md:max-w-3xl border-4 border-blue-100"
          />
        </motion.div>
      </div>
    </section>
  );
}



function MeetBigleeAI() {
  const [typed, setTyped] = React.useState("");
  const story = `I wasn’t always a fitness coach. In fact, I started as a stressed IT professional pulling late nights. But my passion for fitness kept burning—I’d hit the gym at 5am, even late after work. One day, I took the leap, quit corporate, and built my true calling in health and fitness. After 20+ years, I’ve won titles like Mr. Tamil Nadu and—more importantly—helped thousands transform. My approach? No-nonsense and passionate. I’ll push you, but I’ll always support you.`;

  React.useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setTyped(story.slice(0, i));
      i++;
      if (i > story.length) clearInterval(timer);
    }, 4);
    return () => clearInterval(timer);
  }, [story]);

  return (
    <section className="bg-blue-50 py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="flex justify-center">
          <img src="/meet.jpg" alt="Coach Murali" className="rounded-2xl shadow-xl w-full md:w-[115%] max-w-3xl object-cover border-4 border-blue-100" />
        </div>
        <div className="md:pl-10 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl mb-6 font-extrabold text-blue-700" style={headingFont}>
            Coach Murali’s Story
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-blue-800 whitespace-pre-line" style={textFont}>
            {typed}
          </p>
        </div>
      </div>
    </section>
  );
}

function WhatIsDigitalTwinPreview() {
  const navigate = useNavigate();
  return (
    <section className="w-full py-16 px-6 md:px-16 bg-white text-center">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-4xl font-bold mb-5 text-blue-800" style={headingFont}>What is the Digital Twin?</h3>
        <p className="text-lg text-blue-800 mb-6" style={textFont}>
          My Digital Twin is “Coach Biglee on-demand.” An AI and real-human powered coaching assistant, available to you 24/7 on WhatsApp. Log your meals, send workout videos, ask questions—whenever you need it, guidance happens instantly and personally.
        </p>
        <button
          onClick={() => navigate("/digital-twin")}
          className="mt-5 px-8 py-3 rounded-lg font-bold shadow bg-blue-600 text-white hover:bg-blue-700 transition"
          style={headingFont}
        >Learn More About the Digital Twin</button>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="bg-blue-100 py-20 px-6 md:px-14" id="benefits-section">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-5xl font-extrabold mb-12 text-blue-700" stylestyle={{ fontFamily: "'Montserrat', 'Nunito', sans-serif" }}>Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <BenefitCard
            title="Personalized Plans"
            text="A custom diet and workout plan tailored to your body, schedule, and goals—including specific medical conditions."
            icon={<Cpu className="w-12 h-12 text-blue-500 mx-auto" />}
          />
          <BenefitCard
            title="24/7 Guidance & Accountability"
            text="Daily check-ins, meal/photo logs, form correction, support—on WhatsApp, whenever you need it."
            icon={<Users className="w-12 h-12 text-cyan-600 mx-auto" />}
          />
          <BenefitCard
            title="Holistic Health Focus"
            text="Guidance not just on workouts, but stress, sleep, and true lifestyle upgrades."
            icon={<Star className="w-12 h-12 text-pink-400 mx-auto" />}
          />
          <BenefitCard
            title="Family-Friendly Fitness"
            text="Bring your family—kids and spouse can join in. Become a healthier family, together."
            icon={<Users className="w-12 h-12 text-green-600 mx-auto" />}
          />
          <BenefitCard
            title="Continuous Progress Monitoring"
            text="You’ll receive regular reviews—weight, measurements, progress reports and plans that adapt to results."
            icon={<Cpu className="w-12 h-12 text-orange-400 mx-auto" />}
          />
          <BenefitCard
            title="Real Results, That Last"
            text="Results for life—not just quick fixes. Drop kilos, build muscle, transform your health for the long term."
            icon={<Star className="w-12 h-12 text-yellow-400 mx-auto" />}
          />
        </div>
      </div>
    </section>
  );
}

function BenefitCard({ title, text, icon }) {
  return (
    <motion.div
      className="bg-white shadow rounded-xl p-8 flex flex-col items-center gap-4 border-2 border-blue-200 hover:bg-blue-50 transition"
      whileHover={{ scale: 1.045 }}
    >
      {icon}
      <h4 className="text-xl font-bold text-blue-700 mb-2" style={headingFont}>{title}</h4>
      <p className="text-blue-800" style={textFont}>{text}</p>
    </motion.div>
  );
}


function Footer() {
  return (
    <footer className="bg-blue-900 text-white text-center py-8 px-6">
      <p style={textFont}>© 2025 Lifestyle AI • Powered by Lifestyle AI • All rights reserved</p>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/916268230392?text=Hi"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 z-50"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}

