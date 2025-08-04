import React from "react";

const VolunteerForm = () => {
  return (
    <section className="py-16 px-6 bg-pink-50" id="volunteer">
      <h2 className="text-4xl font-bold text-center text-pink-700 mb-10">
        Join Our Mission
      </h2>
      <form className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg space-y-6">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-300"
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-300"
          required
        />
        <textarea
          placeholder="Why do you want to volunteer?"
          className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-300"
          rows="5"
          required
        ></textarea>
        <button
          type="submit"
          className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
        >
          Submit
        </button>
      </form>
    </section>
  );
};

export default VolunteerForm;
