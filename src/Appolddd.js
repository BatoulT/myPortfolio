import React from "react";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";

export default function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      {/* Gradient Animation Keyframes */}
      <style>
        {`
          @keyframes gradientMove {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
          }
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
        `}
      </style>
      {/* Animated Navigation Bar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full bg-gray-900 bg-opacity-90 z-20 shadow-md"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold text-purple-400">Our Portfolio</span>
          <ul className="flex space-x-8 text-lg">
            {[
              { label: "Home", href: "#home" },
              { label: "About Us", href: "#about" },
              { label: "Projects", href: "#projects" },
              { label: "Skills", href: "#skills" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <motion.li
                key={item.label}
                whileHover={{ scale: 1.1, color: "#a855f7" }}
                className="transition"
              >
                <a href={item.href} className="hover:text-purple-400 transition">
                  {item.label}
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.nav>

      {/* Particle Background */}
      <Particles
        className="absolute top-0 left-0 w-full h-full -z-10"
        options={{
          background: { color: "transparent" },
          fpsLimit: 60,
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
          },
          particles: {
            color: { value: "#a855f7" },
            links: { enable: true, color: "#9333ea" },
            move: { enable: true, speed: 1 },
            number: { value: 60 },
            size: { value: 2 },
          },
        }}
      />

      {/* Hero Section with Animated Gradient Background */}
      <section
        id="home"
        className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 pt-24 overflow-hidden"
      >
        {/* Animated Gradient Background */}
        <div
          className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-br from-purple-600 via-gray-900 to-purple-400 opacity-80"
          style={{
            background: "linear-gradient(270deg, #a855f7, #9333ea, #1e293b, #a855f7)",
            backgroundSize: "600% 600%",
            animation: "gradientMove 10s ease infinite",
            boxShadow: "0 0 80px 20px #a855f7, 0 0 120px 40px #9333ea"
          }}
        >
          {/* Animated Programming Languages Floating */}
          <span
            style={{
              position: "absolute",
              top: "10%",
              left: "15%",
              color: "#f7df1e",
              fontWeight: "bold",
              fontSize: "1.5rem",
              opacity: 0.25,
              pointerEvents: "none",
              animation: "swim0 12s linear infinite alternate",
              zIndex: -1,
            }}
          >
            JavaScript
          </span>
          <span
            style={{
              position: "absolute",
              top: "30%",
              left: "70%",
              color: "#3776ab",
              fontWeight: "bold",
              fontSize: "1.5rem",
              opacity: 0.25,
              pointerEvents: "none",
              animation: "swim1 14s linear infinite alternate",
              zIndex: -1,
            }}
          >
            Python
          </span>
          <span
            style={{
              position: "absolute",
              top: "60%",
              left: "20%",
              color: "#777bb4",
              fontWeight: "bold",
              fontSize: "1.5rem",
              opacity: 0.25,
              pointerEvents: "none",
              animation: "swim2 10s linear infinite alternate",
              zIndex: -1,
            }}
          >
            PHP
          </span>
          <span
            style={{
              position: "absolute",
              top: "80%",
              left: "60%",
              color: "#e38c00",
              fontWeight: "bold",
              fontSize: "1.5rem",
              opacity: 0.25,
              pointerEvents: "none",
              animation: "swim3 13s linear infinite alternate",
              zIndex: -1,
            }}
          >
            SQL
          </span>
          <span
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              color: "#e34c26",
              fontWeight: "bold",
              fontSize: "1.5rem",
              opacity: 0.25,
              pointerEvents: "none",
              animation: "swim4 11s linear infinite alternate",
              zIndex: -1,
            }}
          >
            HTML
          </span>
          <span
            style={{
              position: "absolute",
              top: "20%",
              left: "80%",
              color: "#2965f1",
              fontWeight: "bold",
              fontSize: "1.5rem",
              opacity: 0.25,
              pointerEvents: "none",
              animation: "swim5 15s linear infinite alternate",
              zIndex: -1,
            }}
          >
            CSS
          </span>
          <span
            style={{
              position: "absolute",
              top: "75%",
              left: "35%",
              color: "#61dafb",
              fontWeight: "bold",
              fontSize: "1.5rem",
              opacity: 0.25,
              pointerEvents: "none",
              animation: "swim6 12s linear infinite alternate",
              zIndex: -1,
            }}
          >
            React
          </span>
          <span
            style={{
              position: "absolute",
              top: "40%",
              left: "10%",
              color: "#ff2d20",
              fontWeight: "bold",
              fontSize: "1.5rem",
              opacity: 0.25,
              pointerEvents: "none",
              animation: "swim7 13s linear infinite alternate",
              zIndex: -1,
            }}
          >
            Laravel
          </span>
        </div>
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-purple-400 relative"
        >
          Modern Full-Stack Websites...
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-4 text-lg text-gray-300 max-w-2xl relative"
        >
          Hi! We’re two passionate developers who craft fast, responsive, and
          scalable web applications for businesses and individuals.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 space-x-4 relative"
        >
          <button className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition">
            View Projects
          </button>
          <button className="px-6 py-3 border border-purple-600 rounded-lg hover:bg-purple-700 transition">
            Contact Us
          </button>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20 bg-gray-800">
        <h2 className="text-3xl font-bold text-purple-400 mb-6">About Us</h2>
        <p className="text-gray-300 max-w-3xl">
          We are a team of two full-stack developers with expertise in React,
          Laravel, TailwindCSS, and SQL databases. We create custom solutions
          for startups, companies, and personal projects.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-6 py-20">
        <h2 className="text-3xl font-bold text-purple-400 mb-10">Skills</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {["React", "Laravel", "TailwindCSS", "MySQL"].map((skill) => (
            <motion.div
              key={skill}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 p-6 rounded-lg text-center shadow-lg"
            >
              <h3 className="text-xl font-semibold">{skill}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-6 py-20 bg-gray-800">
        <h2 className="text-3xl font-bold text-purple-400 mb-10">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((id) => (
            <motion.div
              key={id}
              whileHover={{ rotateY: 180 }}
              className="bg-gray-700 p-6 rounded-lg shadow-lg text-center transform-gpu"
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d",
              }}
            >
              <h3 className="text-xl font-semibold">Project {id}</h3>
              <p className="text-gray-400 mt-2">
                Short description about project {id}.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20">
        <h2 className="text-3xl font-bold text-purple-400 mb-6">Contact</h2>
        <form className="max-w-xl space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none"
          ></textarea>
          <button className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-center py-4 text-gray-400">
        © {new Date().getFullYear()} Our Portfolio. All rights reserved.
      </footer>
    </div>
  );
}
