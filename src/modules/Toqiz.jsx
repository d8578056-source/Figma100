import PrmariBtn from "./PrmariBtn";

const posts = [
  {
    type: "Podcast",
    category: "Marketing",
    date: "September 4, 2020",
    time: "36 min",
    title: "What is traffic arbitrage and does it really make money?",
    desc: "Pharetra, ullamcorper iaculis viverra parturient sed id sed. Convallis proin dignissim lacus, purus gravida...",
    action: "Listen",
    img: "/src/assets/images/q1.png",
    bg: "bg-sky-300",
  },
  {
    type: "Video",
    category: "Management",
    date: "August 25, 2020",
    time: "45 min",
    title:
      "What to do and who to talk to if you want to get feedback on the product",
    desc: "Neque a, senectus consectetur odio in aliquet nec eu. Ultricies ac nibh urna urna sagittis faucibus...",
    action: "Watch",
    img: "/src/assets/images/q2.png",
    bg: "bg-emerald-200",
  },
  {
    type: "Article",
    category: "Design",
    date: "August 8, 2020",
    time: "",
    title:
      "Should you choose a creative profession if you are attracted to creativity?",
    desc: "Curabitur nisl tincidunt eros venenatis vestibulum ac placerat. Tortor, viverra sed vulputate ultrices...",
    action: "Read",
    img: "/src/assets/images/q3.png",
    bg: "bg-yellow-200",
  },
];

export default function LatestPosts() {
  return (
    <section className="bg-white px-10 py-20 text-black">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <p className="text-sm tracking-widest text-gray-400">
            OUR BLOG
          </p>
          <h2 className="mt-2 text-4xl font-bold">
            Latest posts
          </h2>
        </div>

        <PrmariBtn title="Go to blog" />
        
       
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <div key={index} className="group">
            <div
              className={`relative mb-5 h-56 overflow-hidden rounded-xl ${post.bg}`}
            >
              <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1 text-xs font-medium text-gray-800 shadow">
                {post.type}
              </span>

              <img
                src={post.img}
                alt={post.title}
                className="mx-auto h-full object-contain p-6"
              />
            </div>

            <div className="mb-2 flex items-center gap-4 text-sm text-gray-400">
              <span>{post.category}</span>
              <span>•</span>
              <span>{post.date}</span>
              {post.time && (
                <>
                  <span>•</span>
                  <span>{post.time}</span>
                </>
              )}
            </div>

            <h3 className="mb-3 text-lg font-semibold leading-snug transition group-hover:text-orange-500">
              {post.title}
            </h3>

            <p className="mb-4 text-sm text-gray-400">
              {post.desc}
            </p>

            <button className="flex items-center gap-2 text-sm font-medium text-orange-500 transition hover:gap-3">
              {post.action}
              <span>→</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
