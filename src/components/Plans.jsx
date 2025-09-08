import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const headingFont = { fontFamily: "'Montserrat', 'Nunito', sans-serif" };
const textFont = { fontFamily: "'Open Sans', sans-serif" };

export default function PlansSection() {
  const navigate = useNavigate();
  const plansRef = useRef(null);

  useEffect(() => {
    if (window.location.hash === "#plans" && plansRef.current) {
      plansRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const plans = [
    {
      name: "Monthly Plan",
      price: "₹6,999/month",
      description: "Ongoing coaching with 24/7 Digital Twin support, weekly check-ins, and plan adjustments. Cancel any time.",
    },
    {
      name: "3-Month Transformation",
      price: "₹17,999 (12 weeks)",
      description: "12 weeks of intensive coaching, full support, and best results at a discounted package price.",
    },
    {
      name: "Personalized Plan",
      price: "₹2,999 (One-Time)",
      description: "Get a custom diet and workout roadmap from Biglee, no ongoing coaching—execute on your own.",
    },
  ];

  return (
    <section id="plans-pricing-section" ref={plansRef} className="bg-white py-10 px-6 md:px-14 scroll-mt-20">
      <div className="max-w-7xl mx-auto text-center">
        <h3
          className="text-4xl md:text-5xl font-extrabold mb-10 text-blue-800"
          style={headingFont}
        >
          Plans & Pricing
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              className="p-7 bg-blue-50 rounded-lg border border-blue-200 shadow-md cursor-pointer hover:scale-105 hover:bg-blue-100 transition-transform"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="text-2xl font-semibold text-blue-700 mb-3" style={headingFont}>{plan.name}</h4>
              <p className="text-3xl font-extrabold text-blue-800 mb-5" style={headingFont}>{plan.price}</p>
              <p className="text-blue-700 mb-6" style={textFont}>{plan.description}</p>
              <button
                onClick={() => navigate("/signup")}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition focus:outline-none focus:ring-4 focus:ring-blue-500"
              >
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
