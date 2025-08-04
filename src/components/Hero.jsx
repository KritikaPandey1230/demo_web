import React from "react";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-yellow-100 to-pink-100 py-24 text-center shadow-md">
      <img
        src="/images/img0.jpg"
        alt="Foundation Logo"
        className="mx-auto mb-6 w-44 h-44 object-cover rounded-full shadow-lg border-4 border-white"
      />
      <h1 className="text-5xl font-extrabold text-gray-800 font-serif tracking-wide">
        Basti Ki Pathshala Foundation
      </h1>
      <p className="mt-6 text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
        Igniting hope through education in the heart of underserved
        communities—where dreams begin and futures change.
      </p>
      <div className="mt-8">
        <a
          href="#volunteer"
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full shadow-lg text-lg font-semibold mr-4 transition-all duration-300"
        >
          Join as Volunteer
        </a>
        <a
          href="#contact"
          className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full shadow-lg text-lg font-semibold transition-all duration-300"
        >
          Donate Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
