const courses = [
  {
    category: "Marketing",
    title: "The Ultimate Google Ads Training Course",
    price: "$100",
    author: "Jerome Bell",
  },
  {
    category: "Management",
    title: "Product Management Fundamentals",
    price: "$480",
    author: "Marvin McKinney",
    Image:"src/assets/images/h1.png"
  },
  {
    category: "HR & Recruiting",
    title: "HR Management and Analytics",
    price: "$200",
    author: "Leslie Alexander Li",
  },
  {
    category: "Marketing",
    title: "Brand Management & PR Communications",
    price: "$530",
    author: "Kristin Watson",
  },
  {
    category: "Design",
    title: "Graphic Design Basic",
    price: "$500",
    author: "Guy Hawkins",
  },
  {
    category: "Management",
    title: "Business Development Management",
    price: "$400",
    author: "Dianne Russell",
  },
  {
    category: "Development",
    title: "Highload Software Architecture",
    price: "$600",
    author: "Brooklyn Simmons",
  },
  {
    category: "HR & Recruiting",
    title: "Human Resources – Selection and Recruitment",
    price: "$150",
    author: "Kathryn Murphy",
  },
  {
    category: "Design",
    title: "User Experience. Human-centered Design",
    price: "$240",
    author: "Cody Fisher",
  },
];

export default function Courses() {
  return (
    <section className="bg-white text-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div className="flex gap-6 text-sm">
            <button className="px-4 py-2 border border-red-500 text-red-500 rounded">
              All
            </button>
            <button>Marketing</button>
            <button>Management</button>
            <button>HR & Recruiting</button>
            <button>Design</button>
            <button>Development</button>
          </div>

          <input
            type="text"
            placeholder="Search course..."
            className="bg-white text-black px-4 py-2 rounded-md w-64 outline-none"
          />
        </div>

        <div className="grid grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white text-gray-800 rounded-lg overflow-hidden shadow-lg"
            >
              <div className="bg-yellow-400 h-48 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-yellow-300" />
              </div>

              <div className="p-6">
                <span className="inline-block text-xs px-3 py-1 bg-gray-100 rounded mb-3">
                  {course.category}
                </span>

                <h3 className="font-semibold text-lg mb-4">
                  {course.title}
                </h3>

                <p className="text-sm text-gray-500">
                  <span className="text-red-500 font-semibold">
                    {course.price}
                  </span>{" "}
                  | by {course.author}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-gray-400 hover:text-white transition">
            Load more
          </button>
        </div>
      </div>
    </section>
  );
}
