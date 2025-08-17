import { motion } from "framer-motion";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaPhone, FaLinkedin, FaInstagram, FaLaptopCode, FaMobileAlt, FaServer } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import emailjs from 'emailjs-com';

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  // Contact form state
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setSent(false);
    emailjs.send(
      'service_jjvic9n', // Replace with your EmailJS service ID
      'template_23g6fbs', // Replace with your EmailJS template ID
      {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      },
      'DiNXhwXV0nXutKtCa' // Replace with your EmailJS user ID
    )
      .then(() => {
        setSending(false);
        setSent(true);
        setForm({ name: '', email: '', message: '' });
      })
      .catch(() => {
        setSending(false);
        setSent(false);
        alert('Failed to send message. Please try again.');
      });
  };
  return (
    <div className="text-white font-sans min-h-screen">
      {/* Animated Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="fixed top-0 left-0 w-full px-2 sm:px-4 md:px-10 py-3 sm:py-4 md:py-6 backdrop-blur-lg from-gray-900 to-blue-900/80 shadow-lg z-50 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0"
      >
        <div className="w-full flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold text-blue-400 ml-5">MyPortfolio</h1>
          <ul className="hidden sm:flex gap-4 sm:gap-8 font-medium">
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
          {/* Mobile Nav Toggle */}
          <button className="sm:hidden text-2xl text-blue-400 mr-10" onClick={() => setNavOpen(!navOpen)}>
            {navOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        {/* Mobile Nav Menu */}
        {navOpen && (
          <ul className="flex flex-col gap-4 font-medium w-full bg-gray-900/95 rounded-lg mt-2 p-4 sm:hidden">
            {["home", "about", "skills", "projects", "contact"].map((section) => (
              <li
                key={section}
                className="cursor-pointer hover:text-blue-400 transition-colors capitalize text-lg"
                onClick={() => {
                  setNavOpen(false);
                  document.getElementById(section).scrollIntoView({ behavior: "smooth" });
                }}
              >
                {section}
              </li>
            ))}
          </ul>
        )}
      </motion.nav>

      {/* Home Section */}
      <section
        id="home"
        className="flex items-center justify-center min-h-screen px-2 sm:px-4 md:px-20 sm:pt-32 md:pt-24 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(20,20,40,0.85), rgba(20,20,40,0.85)), url('/assets/bg-coding.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="w-full max-w-lg md:w-1/2 flex flex-col gap-6 z-10 items-center text-center justify-center">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-center"
          >
            Turning <span className="text-blue-400">Ideas</span><br /> into Interactive <span className="text-blue-400">Reality</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg sm:text-base md:text-lg text-gray-300 text-center"
          >
            I’m <span className="text-blue-400 font-semibold">[Your Name]</span>, a <span className="font-medium">Full Stack Developer</span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <button
              className="px-4 sm:px-6 py-2 sm:py-3 border border-blue-600 rounded-lg hover:bg-blue-700 transition w-full md:w-auto"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get in Touch
            </button>
          </motion.div>
        </div>
      </section>

  {/* About Section */}
  <section id="about" className="bg-gray-900 pt-28 sm:pt-32 md:pt-48 pb-8 md:pb-20 px-2 sm:px-4 md:px-10 min-h-screen">
        <motion.div
          className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row gap-10 md:gap-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* Left Side: Vertical line with dots and skills */}
          <motion.div
            className="md:w-1/2 flex flex-row items-center justify-start gap-4 sm:gap-6 md:gap-10 pl-6 sm:pl-6 md:pl-15"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Vertical line with dots */}
            <div className="flex flex-col items-center mr-8">
              <span className="w-1 h-16 bg-blue-500"></span>
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2"></span>
              <span className="w-1 h-16 bg-blue-500  mt-2"></span>
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2"></span>
              <span className="w-1 h-16 bg-blue-500 mt-2"></span>
            </div>
            {/* Skills List */}
            <div className="flex flex-col gap-12 sm:gap-8 md:gap-12">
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
          </motion.div>

          {/* About & Stats Right Side */}
          <motion.div
            className="md:w-1/2 flex flex-col justify-center items-start mt-6 md:mt-0"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl font-bold text-white mb-6 text-center md:text-left w-full flex justify-center md:justify-start"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              About Me
            </motion.h2>
            <motion.p
              className="text-gray-300 mb-8 text-center md:text-left"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
            >
              I started my software journey from photography. Through that, I learned to love the process of creating from scratch.
              Since then, this has led me to software development as it fulfills my love for learning and building things.
            </motion.p>
            <div className="flex gap-4 sm:gap-8 md:gap-12 mt-4 flex-wrap">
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
          </motion.div>
  </motion.div>
      </section>

      {/* Skills Section (Animated) */}
      <motion.section
        id="skills"
        className="bg-gradient-to-r from-gray-900 to-blue-900 py-10 sm:py-16 md:py-24 px-2 sm:px-4 md:px-10"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-8 sm:mb-12 text-center">Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-10">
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
  <section id="projects" className="pt-8 sm:pt-12 md:pt-24 pb-8 md:pb-20 px-2 sm:px-4 md:px-6 bg-gray-900 flex flex-col items-center justify-center">
        <motion.div
          className="flex flex-col items-center mb-10 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <motion.h2 className="text-4xl font-bold text-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            Projects
          </motion.h2>
          <div className="flex flex-col items-center mt-5">
            <span className="w-0.5 h-10 bg-blue-500 mx-auto"></span>
            <span className="w-1 h-1 bg-blue-500 rounded-full mt-1 mx-auto"></span>
          </div>
  </motion.div>
  <motion.div
    className="max-w-5xl w-full mx-auto flex flex-col md:flex-row gap-4 sm:gap-6 md:gap-12 items-center justify-center mt-4 sm:mt-6 md:mt-10 text-center"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.2 }}
    viewport={{ once: true }}
  >
          {/* Left: Project Card */}
          <div className="bg-transparent flex-1 min-w-[220px] sm:min-w-[300px] text-center">
            <h3 className="text-2xl font-semibold text-white mb-4 text-center">E-Learning Website</h3>
            <div className="flex flex-wrap gap-3 mb-4 justify-center">
              <span className="bg-gray-800 text-gray-200 px-3 py-1 rounded-full text-sm font-semibold">React</span>
              <span className="bg-gray-800 text-gray-200 px-3 py-1 rounded-full text-sm font-semibold">Laravel</span>
              <span className="bg-gray-800 text-gray-200 px-3 py-1 rounded-full text-sm font-semibold">MySQL</span>
           </div> 
            <p className="text-gray-300 mb-6 max-w-md mx-auto text-center">
              Used components of Javascript to implement basic data structures through the game of Battleship. Used a terminal to display ships and tracked where ships are hit or missed.
            </p>
            <div className="flex gap-4 justify-center w-full">
              <a href="#" className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-blue-600 transition">Live Demo</a>
              <a href="#" className="bg-gray-800 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-gray-700 transition flex items-center gap-2">
                View project <span className="text-lg">↗</span>
              </a>
            </div>
          </div>
          {/* Right: Terminal Screenshot Placeholder with gray rectangle background */}
          <div className="flex-1 flex justify-center items-center min-w-[220px] sm:min-w-[300px] relative">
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
        </motion.div>
      </section>

      {/* Contact Section */}
  <section id="contact" className="py-8 sm:py-10 md:py-20 px-2 sm:px-4 md:px-6 bg-gradient-to-r from-gray-900 to-blue-900 flex items-center justify-center min-h-screen">
    <motion.div
  className="max-w-6xl w-full mx-auto flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-16 items-center justify-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      {/* Left Side: Heading, Description, Contact Info */}
  <div className="md:w-1/2 w-full flex flex-col justify-center items-start text-white px-2 sm:px-4 md:px-0 mb-6 md:mb-0">
        <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
        <p className="text-lg mb-6 text-gray-200 max-w-md">Not sure what you need? The team will be happy to listen to you and suggest ideas you hadn't considered!</p>
        <div className="flex flex-col gap-4 mt-4">
          <div className="flex items-center gap-3">
            <MdEmail className="text-xl" />
            <a href="mailto:tradbatoul1@gmail.com" className="hover:underline text-white">tradbatoul1@gmail.com</a>
          </div>
          <div className="flex items-center gap-3">
            <FaWhatsapp className="text-xl text-white" />
            <a href="https://wa.me/96176788532" target="_blank" rel="noreferrer" className="hover:underline text-white">(+961) 76 788 532</a>
          </div>
          <div className="flex items-center gap-3">
            <FaLinkedin className="text-xl" />
            <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="hover:underline text-white">LinkedIn Profile</a>
          </div>
        </div>
      </div>
      {/* Right Side: Form Card */}
      <div className="md:w-1/2 w-full flex justify-center items-center">
        <form className="bg-white rounded-2xl shadow-lg p-4 sm:p-8 w-full max-w-lg flex flex-col gap-4 sm:gap-6" onSubmit={sendEmail}>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">We'd love to hear from you!<br /><span className="font-normal text-base sm:text-lg">Let's get in touch</span></h3>
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <input type="text" name="name" placeholder="First Name" className="p-2 sm:p-3 rounded border border-gray-300 text-black" value={form.name} onChange={handleFormChange} required />
            <input type="text" name="lastname" placeholder="Last Name" className="p-2 sm:p-3 rounded border border-gray-300 text-black" value={form.lastname || ''} onChange={handleFormChange} />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:gap-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><MdEmail /></span>
              <input type="email" name="email" placeholder="example@gmail.com" className="pl-10 p-2 sm:p-3 rounded border border-gray-300 w-full text-black" value={form.email} onChange={handleFormChange} required />
            </div>
          </div>
          <textarea name="message" placeholder="Your Message" className="p-2 sm:p-3 rounded border border-gray-300 w-full text-black" rows="4" value={form.message} onChange={handleFormChange} required></textarea>
          <button className="bg-blue-800 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition w-full md:w-auto" disabled={sending}>
            {sending ? 'Sending...' : 'Send Message'}
          </button>
           {sent && <p className="text-green-400 mt-2">Message sent successfully!</p>}
        </form>
      </div>
  </motion.div>
  </section>
      {/* Footer Section */}
  <footer className="w-full bg-gray-900 text-gray-300 py-6 px-4 flex flex-col sm:flex-row items-center justify-between border-t border-gray-800">
        <div className="text-center sm:text-left w-full sm:w-auto mb-2 sm:mb-0">
          &copy; {new Date().getFullYear()} MyPortfolio. All rights reserved.
        </div>
        <div className="flex gap-4 justify-center sm:justify-end w-full sm:w-auto">
          <a href="mailto:tradbatoul1@gmail.com" className="hover:text-blue-400" title="Email"><MdEmail /></a>
          <a href="https://wa.me/96176788532" target="_blank" rel="noreferrer" className="hover:text-blue-400" title="WhatsApp"><FaWhatsapp /></a>
          <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="hover:text-blue-400" title="LinkedIn"><FaLinkedin /></a>
          <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noreferrer" className="hover:text-blue-400" title="Instagram"><FaInstagram /></a>
        </div>
      </footer>
    </div>
  );
}
