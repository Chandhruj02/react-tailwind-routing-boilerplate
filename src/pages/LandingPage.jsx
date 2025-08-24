import React, { useState, useEffect } from "react";
import Spinner from "../components/Spinner";

const LandingPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-poppins">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        Welcome to My Landing Page
      </h1>
      <p className="text-lg md:text-2xl mb-6 max-w-xl text-center">
        This is a simple hero section built with React and TailwindCSS.  
        Clean, responsive, and straight to the point.
      </p>
      <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-md shadow hover:bg-gray-200 transition">
        Get Started
      </button>
    </div>
  );
};

export default LandingPage;
