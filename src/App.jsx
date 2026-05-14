export default function EmbeddedPortfolio() {
  const projects = [
    {
      title: "STM32 Home Automation System",
      tech: "STM32, C, Flutter",
      github: "https://github.com/pranesh-u",
      desc: `Developed an STM32-based Bluetooth home automation system using HC-05 UART communication, with bare-metal firmware and a mobile app featuring motion logs and scheduling.`,
    },
    {
      title: "Posture Detection and Correction System",
      tech: "ESP32, Flex Sensor, Accelerometer",
      github: "https://github.com/rohit-373/Wearable_Posture_Detector_System",
      desc: `Designed and developed a smart posture detection and correction system using an ESP32, flex sensor, and accelerometer to continuously monitor body posture in real time.`,
    },
    {
      title: "Physiotherapy Motion Analysis System",
      tech: "ESP32, MPU6050, AWS",
      github: "https://github.com/rohit-373/Physiotherapy-Motion-Analysis-System",
      desc: `Interfaced MPU-6050 with ESP32 over I2C, streaming motion data wirelessly to an AWS-hosted React dashboard while processing accelerometer and gyroscope data for real-time physiotherapy motion analysis.`,
    },
    {
      title: "4-bit Carry Select Adder",
      tech: "Verilog, Vivado",
      github: "https://github.com/rohit-373/Physiotherapy-Motion-Analysis-System",
      desc: `Implemented a 4-bit Carry Select Adder in Verilog using XOR and AND gates with optimized carry propagation.`,
    },
  ];

  const skillCategories = {
    "Embedded Systems": [
      "Embedded C",
      "SPI",
      "I2C",
      "I2S",
      "UART",
      "Timers",
      "PWM",
      "Interrupts",
      "Logic Analyzer",
    ],

    Languages: [
      "C",
      "C++",
      "Python",
      "Java",
      "SQL",
      "Verilog HDL",
    ],

    "Design & Simulation Tools": [
      "LTSpice",
      "ModelSim",
      "MATLAB",
    ],

    "Development Tools": [
      "GitHub",
      "MySQL",
    ],
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur border-b border-zinc-800 bg-zinc-950/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-wide">
            Pranesh Umasankar
          </h1>

          <div className="flex gap-6 text-sm text-zinc-300">
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>

            <a href="#skills" className="hover:text-white transition">
              Skills
            </a>

            <a href="#education" className="hover:text-white transition">
              Education
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
            Aspiring Embedded Systems Developer
          </p>

          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Building reliable
            <span className="block text-zinc-400">
              hardware-software systems.
            </span>
          </h2>

          <p className="text-zinc-300 text-lg leading-relaxed max-w-xl mb-8">
            Passionate about firmware development, digital design,
            low-level programming, and real-time systems.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-2xl border border-zinc-700 hover:border-zinc-500 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl bg-zinc-800/60 p-5">
                <p className="text-zinc-400 mb-2">Firmware</p>
                <h3 className="text-2xl font-bold">C / RTOS</h3>
              </div>

              <div className="rounded-2xl bg-zinc-800/60 p-5">
                <p className="text-zinc-400 mb-2">Protocols</p>
                <h3 className="text-2xl font-bold">UART SPI I2C</h3>
              </div>

              <div className="rounded-2xl bg-zinc-800/60 p-5">
                <p className="text-zinc-400 mb-2">Hardware</p>
                <h3 className="text-2xl font-bold">MCUs + FPGA</h3>
              </div>

              <div className="rounded-2xl bg-zinc-800/60 p-5">
                <p className="text-zinc-400 mb-2">Tools</p>
                <h3 className="text-2xl font-bold">Git + Vivado</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-800"
      >
        <div className="mb-12">
          <p className="text-zinc-400 uppercase tracking-[0.25em] text-sm mb-3">
            Portfolio
          </p>

          <h3 className="text-3xl font-bold">Featured Projects</h3>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-7 hover:-translate-y-2 transition duration-300"
            >


              <h4 className="text-2xl font-semibold mb-3">
                {project.title}
              </h4>

              <p className="text-zinc-400 text-sm mb-4">
                {project.tech}
              </p>

              <p className="text-zinc-300 leading-relaxed mb-6">
                {project.desc}
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                  alt="GitHub"
                  className="h-5 w-5 invert"
                />

                View Repository
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-800"
      >
        <div className="mb-12">
          <p className="text-zinc-400 uppercase tracking-[0.25em] text-sm mb-3">
            Technical Skills
          </p>

          <h3 className="text-3xl font-bold">
            Technologies & Tools
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div
              key={category}
              className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-7"
            >
              <h4 className="text-xl font-semibold mb-6 text-zinc-100">
                {category}
              </h4>

              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 rounded-xl border border-zinc-700 bg-zinc-900 hover:border-zinc-500 transition text-sm"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-800"
      >
        <div className="mb-12">
          <p className="text-zinc-400 uppercase tracking-[0.25em] text-sm mb-3">
            Education
          </p>

          <h3 className="text-3xl font-bold">
            Academic Background
          </h3>
        </div>

        <div className="space-y-8">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h4 className="text-2xl font-semibold mb-2">
                  B.Tech in Electronics and Computer Engineering
                </h4>

                <p className="text-zinc-400 text-lg">
                  Vellore Institute of Technology, Chennai
                </p>
              </div>

              <div className="text-zinc-400 text-sm md:text-right">
                <p>2023 - Present</p>
                <p>CGPA: 9.11</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h4 className="text-2xl font-semibold mb-2">
                  Sri Chaitanya Techno School
                </h4>

                <p className="text-zinc-400 text-lg">
                  Senior Secondary & Secondary Education
                </p>
              </div>

              <div className="text-zinc-400 text-sm md:text-right space-y-1">
                <p>2017 - 2023</p>
                <p>Class XII - 86.2%</p>
                <p>Class X - 91.8%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="relative overflow-hidden border-t border-zinc-800 py-28"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:72px_72px]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <div className="mb-14">
            <p className="text-zinc-400 uppercase tracking-[0.25em] text-sm mb-3">
              Contact
            </p>

            <h3 className="text-3xl font-bold mb-8">
              Let’s Connect
            </h3>

            <p className="text-zinc-300 text-lg leading-relaxed max-w-3xl mx-auto">
              Open to internships, collaborations, and embedded systems projects.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="mailto:pranesh.u@outlook.com"
              className="border border-zinc-700 bg-zinc-900/40 backdrop-blur-sm rounded-sm py-6 px-8 flex items-center justify-center gap-4 hover:border-cyan-400/60 transition-all duration-300"
            >
              <span className="text-2xl">✉</span>

              <span className="text-lg tracking-wide text-zinc-200">
                Email
              </span>
            </a>

            <a
              href="https://github.com/pranesh-u"
              target="_blank"
              rel="noreferrer"
              className="border border-zinc-700 bg-zinc-900/40 backdrop-blur-sm rounded-sm py-6 px-8 flex items-center justify-center gap-4 hover:border-cyan-400/60 transition-all duration-300"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                alt="GitHub"
                className="h-7 w-7 invert"
              />

              <span className="text-lg tracking-wide text-zinc-200">
                GitHub
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/pranesh-umasankar"
              target="_blank"
              rel="noreferrer"
              className="border border-zinc-700 bg-zinc-900/40 backdrop-blur-sm rounded-sm py-6 px-8 flex items-center justify-center gap-4 hover:border-cyan-400/60 transition-all duration-300"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                alt="LinkedIn"
                className="h-7 w-7"
              />

              <span className="text-lg tracking-wide text-zinc-200">
                LinkedIn
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-10">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
          <p>© 2026 Pranesh Umasankar</p>
        </div>
      </footer>
    </div>
  );
}
