import React from "react";

const Gallery = () => {
  return (
    <section className="py-16 px-4 bg-white" id="gallery">
      <h2 className="text-4xl font-bold text-center text-yellow-600 mb-10">
        Moments That Matter
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <img
            key={i}
            src={`/images/img${i}.jpg`}
            alt={`Basti event ${i}`}
            className="rounded-xl shadow-md object-cover w-full h-64"
          />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
