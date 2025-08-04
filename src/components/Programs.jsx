import React from "react";

const Programs = () => {
  return (
    <section className="py-16 bg-yellow-50 px-4" id="programs">
      <h2 className="text-4xl font-bold text-center text-yellow-700 mb-10">
        Our Key Programs
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold text-green-700 mb-3">
            Basti Classrooms
          </h3>
          <p>
            Regular learning sessions conducted inside slums, teaching children
            basic literacy, numeracy, and creative skills.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold text-green-700 mb-3">
            Storytelling & Arts
          </h3>
          <p>
            Sessions focused on moral stories, drama, drawing, and music that
            inspire and build character in young minds.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold text-green-700 mb-3">
            Women & Youth Upliftment
          </h3>
          <p>
            Awareness and skill-based training for women and youth in slum areas
            to foster sustainable community growth.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Programs;
