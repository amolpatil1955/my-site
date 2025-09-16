import React from "react";
import { FaGithub } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { IoLogoInstagram } from "react-icons/io";
import { FaTwitterSquare } from "react-icons/fa";



const App = () => {
  return (
    <>
      <div className="bg-gray-950 text-white min-h-screen">
        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-gray-950/70 border-b border-gray-800">
          <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
            {/* Logo / Name */}
            <a href="#" className="text-2xl font-bold tracking-tight text-indigo-400">
              Port<span className="text-white">Folio</span>
            </a>

            {/* Nav Links */}
            <nav className="hidden md:flex space-x-8 text-sm font-medium">
              <a href="#about" className="hover:text-indigo-400 transition">About</a>
              <a href="#projects" className="hover:text-indigo-400 transition">Projects</a>
              <a href="#skills" className="hover:text-indigo-400 transition">Skills</a>
              <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
            </nav>

            {/* CTA Button */}
            <a
              href="#contact"
              className="hidden md:inline-block rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-400 transition"
            >
              Hire Me
            </a>
          </div>
        </header>

        <section
  id="hero"
  className="relative h-screen w-full flex items-center justify-center text-white overflow-hidden"
>
  {/* Video Background */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute top-0 left-0 w-full h-full object-cover -z-10"
  >
    <source
      src="https://www.videvo.net/videvo_files/converted/2016_07/preview/160628_02_Bokeh_1080p.mp474894.webm"
      type="video/webm"
    />
    Your browser does not support the video tag.
  </video>

  {/* Overlay (optional for better contrast) */}
  <div className="absolute inset-0 bg-black/50 -z-0"></div>

  {/* Hero Content */}
  <div className="relative z-10 text-center px-6 sm:px-12 max-w-4xl">
    <p className="text-sm sm:text-base text-indigo-400 font-semibold tracking-wide uppercase mb-4">
      Hello, I’m
    </p>

    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
      <span className="block text-white">Amol Patil</span>
      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
       Web Developer !
      </span>
    </h1>

    <p className="mt-6 text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
      I craft modern, responsive, and scalable web applications.  
      Passionate about building seamless digital experiences with the latest technologies.
    </p>

    <div className="mt-8 flex justify-center gap-4">
      <a
        href="#projects"
        className="rounded-lg bg-indigo-500 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-md hover:bg-indigo-400 transition"
      >
        View My Work
      </a>
      <a
        href="#contact"
        className="rounded-lg border border-gray-700 px-6 py-3 text-sm sm:text-base font-semibold text-gray-300 hover:border-indigo-500 hover:text-indigo-400 transition"
      >
        Contact Me
      </a>
    </div>
  </div>
</section>

<section
  id="about"
  className="relative bg-gray-950 text-gray-300 px-6 py-20 md:py-28"
>
  <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    {/* Image / Illustration */}
    <div className="flex justify-center">
      <img
        src="https://avatars.githubusercontent.com/u/163282417?s=400&v=4" 
        alt="Amol Patil"
        className="rounded-2xl shadow-lg w-64 md:w-80 lg:w-96 object-cover border border-gray-800"
      />
    </div>

    {/* Text Content */}
    <div>
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
        About <span className="text-indigo-400">Me</span>
      </h2>
      <p className="leading-relaxed text-lg">
        Hello! I’m <span className="text-white font-semibold">Amol Patil</span>, a
        passionate <span className="text-white font-semibold">Software Engineer</span>{" "}
        with a love for crafting modern, scalable, and user-friendly web
        applications. My focus is on building solutions that combine clean
        design with powerful functionality.
      </p>
      <p className="mt-4 leading-relaxed text-lg">
        I enjoy exploring new technologies, optimizing performance, and turning
        ideas into reality. Beyond coding, I’m driven by curiosity and a
        constant desire to learn and grow as a developer.
      </p>

      {/* Skills Badges */}
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="px-4 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium border border-indigo-500/20">
          React
        </span>
        <span className="px-4 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium border border-indigo-500/20">
          Next.js
        </span>
        <span className="px-4 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium border border-indigo-500/20">
          TailwindCSS
        </span>
        <span className="px-4 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium border border-indigo-500/20">
          Node.js
        </span>
        <span className="px-4 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium border border-indigo-500/20">
          MongoDB
        </span>
      </div>
    </div>
  </div>
</section>
</div>
{/* <!-- Projects Section Placeholder --> */}

    <div>
        {/* Skills Section */}
<section id="skills" className="relative bg-gray-900 text-gray-200 py-20 px-6">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
      My <span className="text-indigo-400">Skills</span>
    </h2>

    {/* Skills Grid */}
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {/* Skill Card */}
      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
          alt="React"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">React</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
          alt="Next.js"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">Next.js</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
          alt="Node.js"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">Node.js</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
          alt="MongoDB"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">MongoDB</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
          alt="JavaScript"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">JavaScript</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
          alt="TypeScript"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">TypeScript</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
          alt="Git"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">Git</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
          alt="HTML5"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">HTML5</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
          alt="CSS3"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">CSS3</h3>
      </div>

      <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-indigo-500 hover:shadow-lg transition">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg"
          alt="TailwindCSS"
          className="w-12 h-12 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold">TailwindCSS</h3>
      </div>
    </div>
  </div>
</section>
{/* Projects Section */}
<section id="projects" className="bg-gray-950 text-gray-200 py-20 px-6">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-6">
      My <span className="text-indigo-400">Projects</span>
    </h2>
    <p className="text-gray-400 max-w-2xl mx-auto mb-12">
      Here are some of the projects I’ve worked on recently. Each project demonstrates my
      skills in modern web technologies and problem-solving.
    </p>

    {/* Project Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      {/* Project Card 1 */}
      <div className="group relative bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-gray-800 hover:border-indigo-500 transition">
        <img
          src="https://imgs.search.brave.com/OLyML11YWKzU4N44Z59TQS6M8-4CCGFDME1rpoarujE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z2Vja29ib2FyZC5j/b20vX25leHQvc3Rh/dGljL21lZGlhL0h1/YlNwb3QtZGF0YS1k/cml2ZXMtcGVyZm9y/bWFuY2UuZjdjYjc3/NDUucG5n"
          alt="Project 1"
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
        />
        <div className="p-6 text-left">
          <h3 className="text-xl font-semibold text-white group-hover:text-indigo-400">
 REAL TIME DASHBORAD          </h3>
          <p className="text-gray-400 mt-2 text-sm">
            A modern personal portfolio built with React, TailwindCSS, and Framer Motion.
          </p>
          <div className="mt-4 flex gap-4">
            <a
              href="#"
              target="_blank"
              className="text-sm text-indigo-400 hover:underline"
            >
              Live Demo
            </a>
            <a
              href="#"
              target="_blank"
              className="text-sm text-indigo-400 hover:underline"
            >
              GitHub →
            </a>
          </div>
        </div>
      </div>

      {/* Project Card 2 */}
      <div className="group relative bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-gray-800 hover:border-indigo-500 transition">
        <img
          src="https://imgs.search.brave.com/VBUyCTfXDW7UZ9_fp6zRN-vEH5zczOqoTEy2huO2xsk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS12ZWN0b3Iv/ZWNvbW1lcmNlLWNo/ZWNrb3V0LWxhcHRv/cC1jb25jZXB0LWls/bHVzdHJhdGlvbl8x/MTQzNjAtODI0My5q/cGc_c2VtdD1haXNf/aHlicmlkJnc9NzQw"
          alt="Project 2"
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
        />
        <div className="p-6 text-left">
          <h3 className="text-xl font-semibold text-white group-hover:text-indigo-400">
            E-Commerce App
          </h3>
          <p className="text-gray-400 mt-2 text-sm">
            A full-featured online store using React, Zustand, and Node.js backend.
          </p>
          <div className="mt-4 flex gap-4">
            <a
              href="#"
              target="_blank"
              className="text-sm text-indigo-400 hover:underline"
            >
              Live Demo
            </a>
            <a
              href="#"
              target="_blank"
              className="text-sm text-indigo-400 hover:underline"
            >
              GitHub →
            </a>
          </div>
        </div>
      </div>

      {/* Project Card 3 */}
      <div className="group relative bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-gray-800 hover:border-indigo-500 transition">
        <img
          src="https://imgs.search.brave.com/VomFz3rVorCMmNIRz1NVZDIOSf0HOFe2aSNIIZo-S28/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YXBwaGl0ZWN0LmFl/L2Jsb2cvd3AtY29u/dGVudC91cGxvYWRz/LzIwMjIvMDgvQnVp/bGQtQW5kcm9pZC1D/aGF0LUFwcC5wbmc"
          alt="Project 3"
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
        />
        <div className="p-6 text-left">
          <h3 className="text-xl font-semibold text-white group-hover:text-indigo-400">
            Chat Application
          </h3>
          <p className="text-gray-400 mt-2 text-sm">
            A real-time chat app built with MERN stack and Socket.io for instant messaging.
          </p>
          <div className="mt-4 flex gap-4">
            <a
              href="#"
              target="_blank"
              className="text-sm text-indigo-400 hover:underline"
            >
              Live Demo
            </a>
            <a
              href="#"
              target="_blank"
              className="text-sm text-indigo-400 hover:underline"
            >
              GitHub →
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>



    <div>
        {/* Contact Section */}
<section id="contact" className="relative bg-gray-900 text-gray-200 py-20 px-6">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
      Get in <span className="text-indigo-400">Touch</span>
    </h2>
    <p className="text-gray-400 mb-12">
      Have a project idea, job opportunity, or just want to say hi?  
      Let’s connect — I’d love to hear from you!
    </p>

    {/* Contact Grid */}
    <div className="grid md:grid-cols-2 gap-10 text-left">
      {/* Contact Details */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <span className="p-3 rounded-full bg-indigo-500/10 text-indigo-400">
            📧
          </span>
          <div>
            <h3 className="text-lg font-semibold">Email</h3>
            <a href="mailto:amolpatil@example.com" className="text-gray-400 hover:text-indigo-400">
              amolpatil@example.com
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="p-3 rounded-full bg-indigo-500/10 text-indigo-400">
            📱
          </span>
          <div>
            <h3 className="text-lg font-semibold">Phone</h3>
            <p className="text-gray-400">+91 98765 43210</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="p-3 rounded-full bg-indigo-500/10 text-indigo-400">
            📍
          </span>
          <div>
            <h3 className="text-lg font-semibold">Location</h3>
            <p className="text-gray-400">SURAT Gujrat, India</p>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <a href="https://github.com/amolpatil" target="_blank" className="text-gray-400 hover:text-indigo-400 text-2xl"><FaGithub />
</a>
          <a href="https://linkedin.com/in/amol-rajput-327243324" target="_blank" className="text-gray-400 hover:text-indigo-400 text-2xl"><CiLinkedin />
</a>
          <a href="https://twitter.com/amolpatil" target="_blank" className="text-gray-400 hover:text-indigo-400 text-2xl"><FaTwitterSquare />
</a>
        </div>
      </div>

      {/* Contact Form */}
      <form className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 shadow-lg space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300">Name</label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full mt-2 px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-200 focus:border-indigo-500 focus:ring focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300">Email</label>
          <input
            type="email"
            placeholder="Your Email"
            className="w-full mt-2 px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-200 focus:border-indigo-500 focus:ring focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300">Message</label>
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full mt-2 px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-200 focus:border-indigo-500 focus:ring focus:ring-indigo-500/20"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-500 px-6 py-3 text-white font-semibold hover:bg-indigo-400 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  </div>
</section>
{/* Footer Section */}
<footer className="bg-gray-900 text-gray-400 py-10">
  <div className="max-w-6xl mx-auto px-6 md:px-12">
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-gray-700 pt-8">
      
      {/* Branding */}
      <div className="text-center md:text-left">
        <h3 className="text-xl font-semibold text-white">Amol Patil</h3>
        <p className="text-sm text-gray-500">Software Engineer</p>
      </div>

      {/* Footer Links */}
      <div className="flex gap-6">
        <a href="#about" className="hover:text-indigo-400 transition">About</a>
        <a href="#skills" className="hover:text-indigo-400 transition">Skills</a>
        <a href="#projects" className="hover:text-indigo-400 transition">Projects</a>
        <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
      </div>

      {/* Social Icons */}
      <div className="flex gap-4 text-2xl">
        <a href="https://github.com/amolpatil1955" target="_blank" className="hover:text-indigo-400"><FaGithub />
</a>
        <a href="https://www.linkedin.com/in/amol-rajput-327243324/" target="_blank" className="hover:text-indigo-400">💼</a>
        <a href="" target="_blank" className="hover:text-indigo-400"><IoLogoInstagram />
</a>
      </div>
    </div>

    {/* Copyright */}
    <div className="mt-6 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} Amol Patil. All rights reserved.
    </div>
  </div>
</footer>

    </div>
    </>
  );
}
export default App;

