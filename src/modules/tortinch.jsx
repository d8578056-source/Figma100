import React, { useState } from "react";

const tabs = [
  { id: 1, title: "Experienced Tutors", content: "Only practicing tutors", active: true },
  { id: 2, title: "Feedback & Support", content: "We support you 24/7" },
  { id: 3, title: "24/7 Online Library", content: "Access anytime" },
  { id: 4, title: "Community", content: "Join our community" },
];

export default function BenefitsSection() {
  const [active, setActive] = useState(1);

  return (
    <section className=" text-black py-16 px-10">
      <p className="text-center text-sm uppercase tracking-widest text-black">Our Benefits</p>
      <h2 className="text-center text-4xl font-bold mt-2 mb-10">That's how we do it</h2>

      <div className="flex justify-center gap-6 mb-12 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition ${
              active === tab.id
                ? "border-red-500 text-red-500"
                : "border-gray-900 text-gray-900 hover:border-red-400 hover:text-red-400"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h3 className="text-3xl font-semibold mb-4">Only practicing tutors</h3>
          <p className="text-gray-900 leading-relaxed">
            Urna nisl, arcu cras nunc. Aenean quam est lobortis mi non fames dictum suspendisse.
            Morbi mauris cras massa ut dolor quis sociis mollis augue. Nunc, sodales tortor sit
            diam mi amet massa. Fermentum diam diam sociis vestibulum. Nulla nisl accumsan, id
            dignissim massa ut amet. Amet enim, nisl tempus vehicula.
          </p>
        </div>

        <div className="flex justify-center">
          <img src="src/assets/images/ilu.png" alt="" />
        </div>
      </div>
    </section>
  );
}
