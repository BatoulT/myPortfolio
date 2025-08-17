import React from "react";
import emailjs from 'emailjs-com';
import { motion } from "framer-motion";
import "./App.css"; // We'll add animations here

// Animation settings
const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 }
});

const projects = [
  {
    title: "E-Commerce Website",
    description: "Full-stack store with Laravel backend and React frontend.",
    tech: ["React", "Laravel", "MySQL"],
    link: "#"
  },
  {
    title: "Chat System",
    description: "Real-time chat with WebSocket and message seen status.",
    tech: ["Laravel", "SQL Server", "WebSockets"],
    link: "#"
  },
  {
    title: "Learning Platform",
    description: "E-learning website with courses, lessons, and dashboards.",
    tech: ["React", "Laravel", "MySQL"],
    link: "#"
  }
];

export default function App() {
  const [activeSection, setActiveSection] = React.useState('home');

  React.useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY;
      let found = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 80; // account for nav height
          if (scrollY >= top) {
            found = id;
          }
        }
      }
      setActiveSection(found);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [form, setForm] = React.useState({ name: '', email: '', message: '' });
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setSent(false);
    emailjs.send(
      'service_jjvic9n',
      'template_23g6fbs',
      {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      },
      'DiNXhwXV0nXutKtCa'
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
  // Mobile nav state
  const [navOpen, setNavOpen] = React.useState(false);
  const navItems = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About Us", href: "#about", id: "about" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];
  return (
    <div className="bg-gray-900 text-white font-sans scroll-smooth">
      {/* Animated Navigation Bar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full bg-gray-900 bg-opacity-90 z-20 shadow-md"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold text-purple-400">Our Portfolio</span>
          {/* Desktop Nav */}
          <ul className="hidden md:flex space-x-8 text-lg">
            {navItems.map((item) => (
              <motion.li
                key={item.label}
                whileHover={{ scale: 1.1, color: "#a855f7" }}
                className="transition"
              >
                <a
                  href={item.href}
                  className={`hover:text-purple-400 transition ${activeSection === item.id ? 'text-purple-400 font-bold' : ''}`}
                  onClick={() => setNavOpen(false)}
                >
                  {item.label}
                </a>
              </motion.li>
            ))}
          </ul>
          {/* Hamburger Icon for Mobile */}
          <button
            className="md:hidden flex items-center px-2 py-1 border border-purple-400 rounded text-purple-400 focus:outline-none"
            onClick={() => setNavOpen(!navOpen)}
            aria-label="Toggle navigation"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        {/* Mobile Nav Menu */}
        {navOpen && (
          <div className="md:hidden bg-gray-900 bg-opacity-95 absolute top-full left-0 w-full shadow-lg z-30">
            <ul className="flex flex-col items-center py-4 space-y-4 text-lg">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`block px-4 py-2 rounded hover:bg-purple-700 hover:text-white transition ${activeSection === item.id ? 'bg-purple-700 text-white font-bold' : 'text-purple-400'}`}
                    onClick={() => setNavOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.nav>

      {/* Home Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center px-4 animated-gradient relative overflow-hidden"
      >
        {/* Animated Programming Languages Floating */}
        <span
          style={{
            position: "absolute",
            top: "10%",
            left: "15%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim0 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          JavaScript
        </span>
        <span
          style={{
            position: "absolute",
            top: "30%",
            left: "80%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim1 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          Python
        </span>
        <span
          style={{
            position: "absolute",
            top: "60%",
            left: "20%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim2 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          PHP
        </span>
        <span
          style={{
            position: "absolute",
            top: "80%",
            left: "60%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim3 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          SQL
        </span>
        <span
          style={{
            position: "absolute",
            top: "60%",
            left: "80%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim4 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          HTML
        </span>
        <span
          style={{
            position: "absolute",
            top: "20%",
            left: "90%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim5 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          CSS
        </span>
        <span
          style={{
            position: "absolute",
            top: "75%",
            left: "35%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim6 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          React
        </span>
        <span
          style={{
            position: "absolute",
            top: "40%",
            left: "10%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim7 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          Laravel
        </span>

         <span
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim8 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
          MySQL
        </span>

        <span
          style={{
            position: "absolute",
            top: "80%",
            left: "10%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim9 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
         Java
        </span>

        <span
          style={{
            position: "absolute",
            top: "85%",
            left: "85%",
            color: "#a19e87ff",
            fontWeight: "bold",
            fontSize: "1.5rem",
            opacity: 0.25,
            pointerEvents: "none",
            animation: "swim10 3s linear infinite alternate",
            zIndex: 0,
            fontFamily: "'Fira Mono', 'Consolas', 'Menlo', 'Monaco', monospace"
          }}
        >
         MongoDB
        </span>

        <motion.h1 className="text-5xl font-bold text-white drop-shadow-lg" {...fadeInUp(0)}>
          Turning Ideas into Interactive Realities
        </motion.h1>
        <motion.p
          className="mt-4 text-gray-100 max-w-lg drop-shadow-md"
          {...fadeInUp(0.3)}
        >
          A full-stack web developers passionate about building sleek, scalable, and user-focused websites from front-end polish to back-end power. Let's turn ideas into impact.
        </motion.p>

        <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-6 space-x-4 relative"
                >
   <button
      className="px-6 py-3 border border-purple-600 rounded-lg hover:bg-purple-700 transition"
      type="button"
      onClick={() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      Contact Us
    </button>
    <button
      className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition"
      type="button"
      onClick={() => {
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      View Projects
    </button>

                </motion.div>
      </section>

      {/* About Section (Parallax) */}
      <section
        id="about"
        className="py-20 px-6 bg-gray-800 bg-fixed bg-cover flex flex-col items-center justify-center"
      >
        <motion.h2 className="text-3xl font-bold text-center mb-10" {...fadeInUp(0)}>
          About Us
        </motion.h2>
        <div className="grid md:grid-cols-1 gap-10 max-w-5xl w-full items-center justify-center text-center">
          <motion.div className="bg-gray-700 p-6 rounded-lg shadow-lg flex justify-center items-center mx-auto" {...fadeInUp(0)}>
            <p className="text-gray-300 mt-3">
              We are a team of developers specialized in React, Laravel, and MySQL, with experts experienced in .NET, SQL Server, and APIs integration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Section with Flip Cards */}
      <section id="projects" className="py-20 px-6">
        <motion.h2 className="text-3xl font-bold text-center mb-10" {...fadeInUp(0)}>
          Our Projects
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div key={index} className="flip-card">
              <div className="flip-card-inner">
                {/* Front */}
                <div className="flip-card-front bg-gray-800 p-6 rounded-lg flex flex-col justify-center">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-gray-300 mt-3">{project.description}</p>
                </div>
                {/* Back */}
                <div className="flip-card-back p-6 rounded-lg flex flex-col justify-center text-black" style={{ backgroundColor: '#a855f7' }}>
                  <p className="font-bold mb-3">Tech Stack:</p>
                  <ul>
                    {project.tech.map((t, i) => <li key={i}>{t}</li>)}
                  </ul>
                  <a href={project.link} className="mt-4 inline-block px-4 py-2 rounded-lg bg-white text-purple-700 font-semibold shadow hover:bg-purple-600 hover:text-white transition duration-300">
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-800">
        <motion.h2 className="text-3xl font-bold text-center mb-10" {...fadeInUp(0)}>
          Contact Us
        </motion.h2>
        <motion.form
          className="max-w-xl mx-auto grid gap-4"
          {...fadeInUp(0.3)}
          onSubmit={sendEmail}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="p-3 rounded bg-gray-700 border border-gray-600"
            value={form.name}
            onChange={handleFormChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="p-3 rounded bg-gray-700 border border-gray-600"
            value={form.email}
            onChange={handleFormChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            className="p-3 rounded bg-gray-700 border border-gray-600"
            rows="5"
            value={form.message}
            onChange={handleFormChange}
            required
          ></textarea>
          <button className="bg-purple-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-purple-500" disabled={sending}>
            {sending ? 'Sending...' : 'Send Message'}
          </button>
          {sent && <p className="text-green-400 mt-2">Message sent successfully!</p>}
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="p-5 bg-gray-900 text-center text-gray-500">
        © {new Date().getFullYear()} Our Dev Team. All rights reserved.
        <div className="flex flex-col items-center mt-3">
          <div className="flex space-x-6 items-center">
            {/* WhatsApp Icon and Phone */}
            <a href="https://wa.me/96176788532" target="_blank" rel="noopener noreferrer" className="flex items-center text-green-400 hover:text-green-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 32 32" fill="currentColor">
                <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.637 1.934 6.627L4 29l7.627-1.934A12.96 12.96 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.98 0-3.91-.58-5.563-1.668l-.397-.25-4.527 1.148 1.148-4.527-.25-.397A9.96 9.96 0 016 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.363-7.227c-.294-.147-1.74-.857-2.01-.955-.27-.099-.468-.147-.666.147-.198.294-.764.955-.937 1.153-.173.198-.345.223-.639.075-.294-.147-1.242-.457-2.367-1.457-.875-.781-1.465-1.743-1.638-2.037-.173-.294-.018-.452.13-.599.134-.133.294-.346.441-.519.147-.173.196-.294.294-.489.099-.198.05-.37-.025-.519-.075-.147-.666-1.611-.912-2.207-.241-.579-.487-.5-.666-.51-.173-.008-.37-.01-.568-.01-.198 0-.519.075-.792.37-.272.294-1.04 1.016-1.04 2.479 0 1.462 1.065 2.877 1.213 3.075.147.198 2.099 3.205 5.08 4.367.711.306 1.264.489 1.697.625.713.227 1.362.195 1.875.118.572-.085 1.74-.711 1.987-1.398.247-.687.247-1.276.173-1.398-.073-.122-.267-.198-.561-.346z" />
              </svg>
              <span className="text-gray-300">+961 76 788 532</span>
            </a>
            {/* Gmail Icon and Email */}
            <a href="mailto:tradbatoul1@gmail.com" className="flex items-center text-red-400 hover:text-red-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 32 32" fill="currentColor">
                <path d="M27 7H5c-1.104 0-2 .896-2 2v14c0 1.104.896 2 2 2h22c1.104 0 2-.896 2-2V9c0-1.104-.896-2-2-2zm0 2v2.382l-11 7.326-11-7.326V9h22zm0 14H5V12.618l11 7.326 11-7.326V23z" />
              </svg>
              <span className="text-gray-300">tradbatoul1@gmail.com</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Add keyframes for swimming animation */}
      <style>
        {`
          @keyframes swim0 {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(-40px) scale(1.1) rotate(-8deg); }
          }
          @keyframes swim1 {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(35px) scale(1.1) rotate(7deg); }
          }
          @keyframes swim2 {
            0% { transform: translateX(0) scale(1); }
            100% { transform: translateX(40px) scale(1.1) rotate(10deg); }
          }
          @keyframes swim3 {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(-30px) scale(1.1) rotate(-6deg); }
          }
          @keyframes swim4 {
            0% { transform: translateX(0) scale(1); }
            100% { transform: translateX(-40px) scale(1.1) rotate(-10deg); }
          }
          @keyframes swim5 {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(40px) scale(1.1) rotate(8deg); }
          }
          @keyframes swim6 {
            0% { transform: translateX(0) scale(1); }
            100% { transform: translateX(-35px) scale(1.1) rotate(-7deg); }
          }
          @keyframes swim7 {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(-35px) scale(1.1) rotate(7deg); }
          }
            @keyframes swim8 {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(-35px) scale(1.1) rotate(7deg); }
          }
             @keyframes swim9 {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(-35px) scale(1.1) rotate(10deg); }
          }

            @keyframes swim10 {
            0% { transform: translateY(0) scale(1); }
            100% { transform: translateY(-35px) scale(1.1) rotate(-10deg); }
          }
        `}
      </style>
    </div>
  );
}
