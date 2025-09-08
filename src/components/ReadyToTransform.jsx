import React from "react";

const headingFont = { fontFamily: "'Montserrat', 'Nunito', sans-serif" };
const textFont = { fontFamily: "'Open Sans', sans-serif" };

export default function ReadyToTransform() {
  return (
    <section className="flex flex-col items-center justify-center py-8 px-4 bg-white">
      <div className="max-w-3xl text-center w-full">
        <h1
          className="mb-4 text-5xl font-extrabold text-blue-800"
          style={headingFont}
        >
          Ready to Transform?
        </h1>
        <p
          className="mb-5 text-xl md:text-2xl text-blue-800 leading-relaxed"
          style={textFont}
        >
          You're serious about making a change—I'm serious about guiding you.<br />
          No more waiting. Start strong, start today!
        </p>
        <div className="text-left bg-blue-50 p-5 rounded-lg shadow-md mx-auto">
          <ol className="list-decimal list-inside space-y-4 text-blue-700 text-lg md:text-xl" style={textFont}>
            <li>
              <strong>WhatsApp me at any time:</strong> Fastest way to get advice, clarity, and support.
            </li>
            <li>
              <strong>Fill the form:</strong> I’ll reach out personally within 24 hours, so you never feel lost or alone in your journey.
            </li>
            <li>
              <strong>Secure your spot:</strong> Choose your plan, sign up, get onboarded, and let’s transform together.
            </li>
          </ol>
        </div>
        <p className="mt-6 text-blue-900 font-bold text-lg md:text-xl" style={textFont}>
          Whatever you choose, take action now—let’s transform your body, health, and life!
        </p>
      </div>
    </section>
  );
}



