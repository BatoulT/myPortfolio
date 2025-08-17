import { motion } from "framer-motion";
import { FaPhone, FaLinkedin, FaInstagram, FaLaptopCode, FaMobileAlt, FaServer } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-blue-900 text-white font-sans min-h-screen">
      {/* Animated Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="fixed top-0 left-0 w-full px-10 py-6 backdrop-blur-md bg-gradient-to-br from-gray-900 to-blue-900 shadow-lg z-50 flex justify-between items-center"
      >
        <h1 className="text-2xl font-bold text-blue-400">MyPortfolio</h1>
        <ul className="flex gap-8 font-medium">
          {["home", "about", "skills", "projects", "contact"].map((section) => (
            <li
              key={section}
              className="cursor-pointer hover:text-blue-400 transition-colors capitalize"
              onClick={() => document.getElementById(section).scrollIntoView({ behavior: "smooth" })}
            >
              {section}
            </li>
          ))}
        </ul>
        <div className="flex gap-5 text-xl text-gray-200">
          <a href="mailto:youremail@example.com" className="hover:text-blue-400 transition-colors">
            <MdEmail />
          </a>
          <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
            <FaLinkedin />
          </a>
          <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
            <FaInstagram />
          </a>
          <a href="tel:+96112345678" className="hover:text-blue-400 transition-colors">
            <FaPhone />
          </a>
        </div>
      </motion.nav>

      {/* Home Section */}
      <section id="home" className="flex flex-col md:flex-row items-center justify-between min-h-screen px-10 md:px-20 pt-24">
      
        <div className="md:w-1/2 flex flex-col gap-6">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl font-bold leading-tight"
          >
            Love to turn <span className="text-blue-400">ideas</span><br /> into <span className="text-blue-400">reality</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg text-gray-300"
          >
            I’m <span className="text-blue-400 font-semibold">[Your Name]</span>, a <span className="font-medium">Full Stack Developer</span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <button
              className="px-6 py-3 border border-blue-600 rounded-lg hover:bg-blue-700 transition"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get in Touch
            </button>
          </motion.div>
        </div>
        <motion.div
          className="md:w-1/2 flex justify-center mt-10 md:mt-0"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <img src={process.env.PUBLIC_URL + '/assets/coder.svg'} alt="Coder" className="w-3/4" />
        </motion.div>
      </section>

      {/* About Section */}
  <section id="about" className="bg-gray-900 pt-48 pb-20 px-10 min-h-screen">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10">
          {/* Left Side: Vertical line with dots and skills */}
          <div className="md:w-1/2 flex flex-row items-center justify-start gap-10 md:pl-15">
            {/* Vertical line with dots */}
            <div className="flex flex-col items-center mr-8">
              <span className="w-1 h-16 bg-blue-500"></span>
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2"></span>
              <span className="w-1 h-16 bg-blue-500  mt-2"></span>
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2"></span>
              <span className="w-1 h-16 bg-blue-500 mt-2"></span>
            </div>
            {/* Skills List */}
            <div className="flex flex-col gap-12">
              <div className="flex items-center gap-4">
                <FaLaptopCode className="text-4xl text-white" />
                <span className="text-lg text-white">Website Development</span>
              </div>
              <div className="flex items-center gap-4">
                <FaMobileAlt className="text-4xl text-white" />
                <span className="text-lg text-white">App Development</span>
              </div>
              <div className="flex items-center gap-4">
                <FaServer className="text-4xl text-white" />
                <span className="text-lg text-white">Website Hosting</span>
              </div>
            </div>
          </div>

          {/* About & Stats Right Side */}
          <div className="md:w-1/2 flex flex-col justify-center items-start">
            <h2 className="text-3xl font-bold text-white mb-6">About Me</h2>
            <p className="text-gray-300 mb-8">
              I started my software journey from photography. Through that, I learned to love the process of creating from scratch.
              Since then, this has led me to software development as it fulfills my love for learning and building things.
            </p>
            <div className="flex gap-12 mt-4">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">120 <span className="text-red-500">+</span></span>
                <span className="text-gray-400 mt-2 text-sm">Completed Projects</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">95 <span className="text-red-500">%</span></span>
                <span className="text-gray-400 mt-2 text-sm">Client Satisfaction</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">10 <span className="text-red-500">+</span></span>
                <span className="text-gray-400 mt-2 text-sm">Years of Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section (Animated) */}
      <motion.section
        id="skills"
        className="bg-gradient-to-r from-gray-900 to-blue-900 py-24 px-10"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Skill Card 1 */}
            <motion.div className="bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col items-center" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} viewport={{ once: true }}>
              <FaLaptopCode className="text-blue-400 text-5xl mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Frontend Development</h3>
              <p className="text-gray-300 text-center mb-4">HTML, CSS, JavaScript, React</p>
              <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                <div className="bg-blue-400 h-3 rounded-full" style={{ width: '90%' }}></div>
              </div>
              <span className="text-blue-400 font-bold">Expert</span>
            </motion.div>
            {/* Skill Card 2 */}
            <motion.div className="bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col items-center" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} viewport={{ once: true }}>
              <FaServer className="text-blue-400 text-5xl mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Backend Development</h3>
              <p className="text-gray-300 text-center mb-4">Node.js, Express, APIs, Databases</p>
              <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                <div className="bg-blue-400 h-3 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <span className="text-blue-400 font-bold">Advanced</span>
            </motion.div>
            {/* Skill Card 3 */}
            <motion.div className="bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col items-center" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} viewport={{ once: true }}>
              <FaMobileAlt className="text-blue-400 text-5xl mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Mobile & UI Design</h3>
              <p className="text-gray-300 text-center mb-4">Responsive Design, Figma, UX/UI</p>
              <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                <div className="bg-blue-400 h-3 rounded-full" style={{ width: '70%' }}></div>
              </div>
              <span className="text-blue-400 font-bold">Intermediate</span>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <section id="projects" className="pt-48 pb-20 px-6 bg-gray-900 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center mb-10">
          <motion.h2 className="text-4xl font-bold text-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            Projects
          </motion.h2>
          <div className="flex flex-col items-center mt-5">
            <span className="w-0.5 h-10 bg-blue-500"></span>
            <span className="w-1 h-1 bg-blue-500 rounded-full mt-1"></span>
          </div>
        </div>
  <div className="max-w-5xl w-full mx-auto flex flex-col md:flex-row gap-12 items-center justify-center mt-10">
          {/* Left: Project Card */}
          <div className="bg-transparent flex-1 min-w-[300px]">
            <h3 className="text-2xl font-semibold text-white mb-4">E-Learning Website</h3>
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="bg-gray-800 text-gray-200 px-3 py-1 rounded-full text-sm font-semibold">React</span>
              <span className="bg-gray-800 text-gray-200 px-3 py-1 rounded-full text-sm font-semibold">Laravel</span>
              <span className="bg-gray-800 text-gray-200 px-3 py-1 rounded-full text-sm font-semibold">MySQL</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Used components of Javascript to implement basic data structures through the game of Battleship. Used a terminal to display ships and tracked where ships are hit or missed.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-blue-600 transition">Live Demo</a>
              <a href="#" className="bg-gray-800 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-gray-700 transition flex items-center gap-2">
                View project <span className="text-lg">↗</span>
              </a>
            </div>
          </div>
          {/* Right: Terminal Screenshot Placeholder with gray rectangle background */}
          <div className="flex-1 flex justify-center items-center min-w-[300px] relative">
            <div className="absolute top-8 left-8 w-full max-w-md h-full bg-gray-800 rounded-lg opacity-60 z-0"></div>
            <div className="bg-black rounded-lg shadow-lg p-6 w-full max-w-md text-green-200 text-xs font-mono relative z-10">
              <div>
                Hit!<br />
                Enter a location to strike i.e., 'A2' from A-J and 0-9<br />
                F2<br />
                Miss!<br />
                F1<br />
                Miss!<br />
                E3<br />
                Hit!<br />
                Enter a location to strike i.e., 'A2' from A-J and 0-9<br />
                D3<br />
                Hit!<br />
                You sunk a Cruiser. There are 4 ships left!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-800 flex flex-col items-center justify-center">
        <motion.h2 className="text-3xl font-bold text-center mb-10" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          Contact
        </motion.h2>
        <form className="max-w-xl w-full grid gap-4">
          <input type="text" placeholder="Your Name" className="p-3 rounded bg-gray-700 border border-gray-600" required />
          <input type="email" placeholder="Your Email" className="p-3 rounded bg-gray-700 border border-gray-600" required />
          <textarea placeholder="Your Message" className="p-3 rounded bg-gray-700 border border-gray-600" rows="5" required></textarea>
          <button className="bg-blue-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-blue-500 transition">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
