import React from "react";

const Contact = () => {
  return (
    <section className="py-16 px-6 bg-yellow-100" id="contact">
      <h2 className="text-4xl font-bold text-center text-yellow-700 mb-10">
        Get in Touch
      </h2>
      <div className="max-w-3xl mx-auto text-center text-gray-700">
        <p className="mb-6">
          Have questions, ideas, or want to collaborate? Reach out to us
          anytime.
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:bastikipathshala@gmail.com"
            className="text-blue-600 underline"
          >
            bastikipathshala@gmail.com
          </a>
        </p>
        <p>
          <strong>Instagram:</strong>{" "}
          <a
            href="https://instagram.com/basti_ki_pathshala"
            target="_blank"
            className="text-blue-600 underline"
          >
            @basti_ki_pathshala
          </a>
        </p>
      </div>
    </section>
  );
};

export default Contact;
