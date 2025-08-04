import React from "react";

const About = () => {
  return (
    <section className="py-20 px-6 bg-white" id="about">
      <h2 className="text-4xl font-bold text-center text-pink-700 mb-10">
        Our Journey & Vision
      </h2>
      <div className="max-w-5xl mx-auto text-gray-700 text-lg leading-loose space-y-7">
        <p>
          <span className="text-green-700 font-bold">
            Basti Ki Pathshala Foundation
          </span>{" "}
          is a heartfelt grassroots initiative dedicated to bringing education
          to children in marginalized slum areas. It started with a simple
          vision:{" "}
          <span className="italic">
            “Education is a Right, Not a Privilege.”
          </span>
        </p>
        <p>
          Founded by passionate youth and registered under the Societies
          Registration Act, 1860, it transforms open spaces into learning
          grounds, bringing structured classes, storytelling, art, and values to
          children who’ve never seen a school from inside.
        </p>
        <p>
          With the motto{" "}
          <span className="italic font-medium">"We Work Together"</span>, this
          foundation brings together volunteers, educators, students, donors,
          and communities in an effort to uplift the next generation—right from
          the heart of the bastis.
        </p>
        <p>
          Their impact is visible in the eyes of every curious learner and the
          smile of every child who now dares to dream bigger. From helping with
          basic literacy to nurturing leadership in kids, they build lives
          through learning.
        </p>
        <p className="text-center text-sm text-gray-500">
          Learn more at{" "}
          <a
            href="https://bastikipathshala.org"
            target="_blank"
            className="text-blue-600 underline"
          >
            bastikipathshala.org
          </a>
        </p>
      </div>
    </section>
  );
};

export default About;
