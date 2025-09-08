import React, { useState } from "react";

const headingFont = { fontFamily: "'Montserrat', 'Nunito', sans-serif" };
const textFont = { fontFamily: "'Open Sans', sans-serif" };

export default function SignupPage() {
  const [formData, setFormData] = useState({
    mobile: "",
    fullName: "",
    gender: "",
    age: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center relative bg-gradient-to-tr from-blue-900 via-indigo-900 to-cyan-800 px-6 py-10">
      <div className="relative z-10 w-full max-w-2xl px-4 py-8 flex flex-col items-center">
        <div className="bg-white rounded shadow-2xl w-full py-10 px-8 md:px-14 border-t-4 border-blue-600">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-2 text-blue-900 tracking-wide" style={headingFont}>
            Contact Us
          </h1>
          <p className="text-center text-blue-700 mb-8 text-lg" style={textFont}>
            Enter your details and our team will contact you soon.
          </p>
          {submitted ? (
            <div className="py-16 text-center text-lg text-green-700 font-bold" style={textFont}>
              Our team will contact you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-8" style={textFont}>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <label htmlFor="mobile" className="block font-semibold text-blue-900 mb-2" style={headingFont}>
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    required
                    pattern="[0-9]{10}"
                    placeholder="Enter mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full rounded border border-blue-300 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 font-semibold transition"
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor="fullName" className="block font-semibold text-blue-900 mb-2" style={headingFont}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    placeholder="Enter full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full rounded border border-blue-300 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 font-semibold transition"
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <label htmlFor="gender" className="block font-semibold text-blue-900 mb-2" style={headingFont}>
                    Gender
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full rounded border border-blue-300 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 font-semibold transition"
                  >
                    <option value="" disabled>
                      Select gender
                    </option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label htmlFor="age" className="block font-semibold text-blue-900 mb-2" style={headingFont}>
                    Age
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    min="1"
                    max="120"
                    required
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full rounded border border-blue-300 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 font-semibold transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-extrabold py-4 rounded-full tracking-wide text-lg shadow-lg uppercase transition"
              >
                Submit
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
