import { useState } from "react";

const testimonials = [
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu diam maecenas diam integer in.",
    name: "Eleanor Pena",
    role: "Position, Course",
    img: "/src/assets/images/eliano.png",
  },
  {
    text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    name: "Courtney Henry",
    role: "Student, UX Design",
    img: "/src/assets/images/eliano.png",
  },
  {
    text: "Dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    name: "Wade Warren",
    role: "Student, Frontend",
    img: "/src/assets/images/eliano.png",
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="bg-white text-black px-10 py-20">
      <p className="text-center text-gray-700 tracking-widest text-sm mb-2">
        TESTIMONIALS
      </p>
      <h2 className="text-center text-4xl font-bold mb-14">
        What our students say
      </h2>

      <div className="relative flex items-center justify-center">
        <button
          onClick={prev}
          className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition"
        >
          ←
        </button>

        <div className="relative w-full max-w-4xl rounded-2xl bg-white text-gray-800 shadow-2xl">
          <div className="p-10">
            <div className="mb-6 text-red-500 text-4xl leading-none">
              “
            </div>

            <p className="mb-8 text-lg leading-relaxed">
              {testimonials[current].text}
            </p>

            <div className="flex items-center gap-4">
              <img
                src={testimonials[current].img}
                alt={testimonials[current].name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">
                  {testimonials[current].name}
                </p>
                <p className="text-sm text-gray-500">
                  {testimonials[current].role}
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={next}
          className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition"
        >
          →
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        {testimonials.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 w-10 cursor-pointer rounded-full transition ${
              index === current
                ? "bg-gray-800"
                : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
