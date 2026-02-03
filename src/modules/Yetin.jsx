import { useState } from "react";

const teamData = [
  {
    name: "Dianne Russell",
    role: "Founder and CEO",
    img: "/src/assets/images/d.png",
  },
  {
    name: "Jerome Bell",
    role: "Founder and Program Director",
    img: "/src/assets/images/b.png",
  },
  {
    name: "Kristin Watson",
    role: "Marketer, Curator of Marketing Course",
    img: "/src/assets/images/e.png",
  },
  {
    name: "Marvin McKinney",
    role: "PM, Curator of Management Course",
    img: "/src/assets/images/image.png",
  },
];

export default function TeamCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % teamData.length);
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? teamData.length - 1 : prev - 1
    );
  };

  return (
    <section className="bg-white text-black px-10 py-16">
      <p className="text-gray-100 text-sm tracking-widest mb-2">
        BEST TUTORS ARE ALL HERE
      </p>
      <h2 className="text-4xl font-bold mb-10">
        Meet our team
      </h2>

      <div className="relative flex items-center">
        <button
          onClick={prev}
          className="mr-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition"
        >
          ←
        </button>

        <div className="flex gap-6 overflow-hidden">
          {teamData.map((item, index) => (
            <div
              key={index}
              className={`w-[260px] text-center transition-all duration-300 ${
                index === current
                  ? "opacity-100 scale-100"
                  : "opacity-50 scale-95"
              }`}
            >
              <div className="bg-yellow-400 rounded-xl p-5">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full rounded-lg"
                />
              </div>
              <h3 className="mt-4 text-lg font-medium">
                {item.name}
              </h3>
              <p className="text-sm text-gray-700">
                {item.role}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={next}
          className="ml-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition"
        >
          →
        </button>
      </div>
    </section>
  );
}
