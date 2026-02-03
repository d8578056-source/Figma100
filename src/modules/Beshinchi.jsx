import React from "react";
import PrmariBtn from "../assets/components/PrmariBtn";

const events = [
  {
    day: "05",
    month: "August",
    time: "11:00 – 14:00",
    title: "Formation of the organizational structure of the company in the face of uncertainty.",
    type: "Online master-class",
    highlight: false,
  },
  {
    day: "24",
    month: "July",
    time: "11:00 – 12:30",
    title: "Building a customer service department. Best Practices.",
    type: "Online lecture",
    highlight: true,
  },
  {
    day: "16",
    month: "July",
    time: "10:00 – 13:00",
    title: "How to apply methods of speculative design in practice. Worldbuilding prototyping.",
    type: "Online workshop",
    highlight: false,
  },
];

export default function EventsSection() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-r from-red-500 via-orange-500 to-orange-400 text-black">
      <div className="max-w-5xl mx-auto">
        <p className="text-center uppercase tracking-widest text-sm text-black/70">Our Events</p>
        <h2 className="text-center text-4xl font-bold mt-2 mb-12">Lectures & workshops</h2>

        <div className="space-y-6">
          {events.map((event, i) => (
            <div
              key={i}
              className={`flex items-center justify-between rounded-xl bg-white p-6 shadow-lg transition hover:scale-[1.01] ${
                event.highlight ? "border border-red-500" : ""
              }`}
            >
              <div className="flex items-center gap-6">
                <div className="text-center min-w-[80px]">
                  <div className="text-4xl font-bold text-red-500">{event.day}</div>
                  <div className="text-sm font-semibold">{event.month}</div>
                  <div className="text-xs text-gray-500">{event.time}</div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-1">{event.title}</h3>
                  <p className="text-sm text-gray-500">{event.type}</p>
                </div>
              </div>

              <button
                className={`px-6 py-2 rounded-md border transition ${
                  event.highlight
                    ? "bg-red-500 text-white border-red-500 hover:bg-red-600"
                    : "border-red-400 text-red-500 hover:bg-red-50"
                }`}
              >
                View more
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 flex justify-center gap-8">
          <p className="text-lg font-semibold mb-4">Do you want more?</p>
          <PrmariBtn title="Explore courses" />
        </div>
      </div>

      {}
      <div className="absolute top-10 right-10 w-40 h-40 border-8 border-white/50 rounded-full"></div>
      <div className="absolute top-16 right-16 w-28 h-28 border-8 border-white/30 rounded-full"></div>
    </section>
  );
}
