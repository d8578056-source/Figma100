import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaTelegramPlane,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1E212C] text-gray-400">
      {/* TOP */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-5 gap-10">
        {/* LOGO */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-4">
            CREATE<span className="text-red-500">X</span>
          </h2>
          <p className="text-sm leading-relaxed mb-6">
            Createx Online School is a leader in online studying.
            We have lots of courses and programs from the main
            market experts.
          </p>

          <div className="flex gap-4 text-lg">
            <FaFacebookF className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaYoutube className="hover:text-white cursor-pointer" />
            <FaTelegramPlane className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaLinkedinIn className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* SITE MAP */}
        <div>
          <h3 className="text-white font-semibold mb-4">SITE MAP</h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Courses</li>
            <li>Events</li>
            <li>Blog</li>
            <li>Contacts</li>
          </ul>
        </div>

        {/* COURSES */}
        <div>
          <h3 className="text-white font-semibold mb-4">COURSES</h3>
          <ul className="space-y-2 text-sm">
            <li>Marketing</li>
            <li>Management</li>
            <li>HR & Recruiting</li>
            <li>Design</li>
            <li>Development</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-white font-semibold mb-4">CONTACT US</h3>
          <ul className="space-y-2 text-sm">
            <li>📞 (405) 555-0128</li>
            <li>✉ hello@createx.com</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            SIGN UP TO OUR NEWSLETTER
          </h3>

          <div className="flex items-center bg-[#2F3342] rounded-md overflow-hidden mb-3">
            <input
              type="email"
              placeholder="Email address"
              className="bg-transparent px-3 py-2 text-sm w-full outline-none text-white"
            />
            <button className="px-4 text-white text-lg hover:text-red-500">
              →
            </button>
          </div>

          <p className="text-xs">
            *Subscribe to our newsletter to receive early updates.
          </p>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="bg-[#171A24]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between text-xs">
          <p>
            © All rights reserved. Made with{" "}
            <span className="text-red-500">♥</span> by Createx Studio
          </p>
          <button className="hover:text-white">GO TO TOP</button>
        </div>
      </div>
    </footer>
  );
}
