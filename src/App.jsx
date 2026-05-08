import {
  SiPython,
  SiPostgresql,
  SiDocker,
  SiReact,
  SiOdoo,
  SiKeycloak,
  SiTelegram,
  SiNotion,
  SiGithub,
  SiGmail,
  SiFacebook,
  SiInstagram
} from "react-icons/si";
import loginImage from "./assets/login.png";
import dashboardImage from "./assets/dashboard.png";
import riwayatImage from "./assets/riwayat.png";
import metabaseImage from "./assets/metabase.png";

import formImage from "./assets/form.png";
import sheetImage from "./assets/sheet.png";
import telegramImage from "./assets/telegram.png";

import notionImage from "./assets/notion.png";
import botImage from "./assets/bot.png";

import ologinImage from "./assets/ologin.png";
import odashboardImage from "./assets/odashboard.png";
import ousersImage from "./assets/ousers.png";
import ousageImage from "./assets/ousage.png";
import jurnalImage from "./assets/jurnal.png";
import durasiImage from "./assets/durasi.png";

export default function Portfolio() {
  const projects = [
    {
      title: 'Enterprise Attendance System',
      description:
        'Enterprise attendance system with LDAP authentication through Keycloak, workflow automation using SpiffWorkflow, Python backend API services, photo storage integration with Synology, PostgreSQL database management, and analytics dashboards powered by Metabase.',
      stack: ['Lovable', 'Python', 'PostgreSQL', 'Keycloak', 'LDAP', 'SpiffWorkflow', 'Synology', 'Metabase'],
    },
    {
      title: 'Financial Request Approval System',
      description:
        'Financial request approval system integrated with SmartSheet and Telegram Bot for real-time department head approvals with automatic status synchronization.',
      stack: ['Telegram Bot', 'SmartSheet API', 'Python'],
    },
    {
      title: 'Telegram Bot for Notion Project Management',
      description:
        'Project management system used for task assignment and team coordination. Project managers create assignments through Notion, and task notifications are automatically delivered to users via Telegram Bot. Users can approve or decline assignments directly from Telegram using interactive action buttons, while task statuses are synchronized automatically with the Notion project management workspace.',
      stack: ['Telegram API', 'Notion API', 'Python'],
    },
    {
      title: 'Odoo Internet Usage Monitoring Module',
      description:
        'Odoo user management module designed to manage internet access registration integrated with LDAP authentication. The system also tracks and calculates daily employee internet usage through centralized monitoring and LDAP-based authentication services.',
      stack: ['Odoo', 'Python', 'LDAP', 'PostgreSQL'],
    },
    {
      title: 'Accounting Journal Service',
      description:
        'Backend service designed to calculate employee working durations and synchronize operational data with Notion for accounting journal and reporting purposes.',
      stack: ['Odoo API','Python', 'Notion API', 'Backend Service'],
    },
    {
      title: 'House Keeper Monitoring System',
      description:
        'Housekeeping monitoring application designed for tracking daily operational activities, task progress, and workforce monitoring in real-time.',
      stack: ['Python', 'PostgreSQL', 'Dashboard'],
    },
  ];

  const skills = {
    Backend: ['Python', 'FastAPI', 'REST API', 'PostgreSQL', 'Odoo'],
    Automation: ['Telegram Bot', 'SpiffWorkflow', 'Notion API', 'SmartSheet API'],
    Infrastructure: ['Docker', 'LDAP', 'Keycloak', 'Synology'],
    Frontend: ['React', 'Tailwind CSS', 'Lovable', 'Metabase'],
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.15),transparent_35%)]" />

      <div className="relative z-10">
        <nav className="sticky top-0 backdrop-blur-xl bg-black/40 border-b border-white/10 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Duden Heryana
            </h1>

            <div className="hidden md:flex gap-8 text-sm text-gray-300">
              <a href="#about" className="hover:text-white transition">About</a>
              <a href="#skills" className="hover:text-white transition">Skills</a>
              <a href="#projects" className="hover:text-white transition">Projects</a>
              <a href="#architecture" className="hover:text-white transition">Architecture</a>
              <a href="#contact" className="hover:text-white transition">Contact</a>
            </div>
          </div>
        </nav>

        <section className="max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm mb-6">
              Fullstack Automation & Integration Developer
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Building
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Enterprise </span>
              Systems & Automation
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-2xl">
              Experienced in building enterprise internal systems, workflow automation, backend integrations,
              authentication systems, monitoring dashboards, and infrastructure orchestration using Python,
              Odoo, PostgreSQL, Telegram Bot, Notion API, Docker, LDAP, and modern web technologies.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="relative">

            <div className="absolute -inset-6 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl rounded-full" />

            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-gray-400 text-sm">Current Focus</p>
                  <h3 className="text-2xl font-bold mt-1">Enterprise Automation</h3>
                </div>

                <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse" />
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
                  <p className="text-sm text-gray-400 mb-2">Authentication</p>
                  <p className="font-semibold">LDAP + Keycloak Integration</p>
                </div>

                <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
                  <p className="text-sm text-gray-400 mb-2">Workflow Engine</p>
                  <p className="font-semibold">SpiffWorkflow Automation</p>
                </div>

                <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
                  <p className="text-sm text-gray-400 mb-2">Infrastructure</p>
                  <p className="font-semibold">Docker • Synology • PostgreSQL</p>
                </div>

                <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
                  <p className="text-sm text-gray-400 mb-2">Monitoring & Analytics</p>
                  <p className="font-semibold">Metabase Dashboard Systems</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-400 font-semibold mb-4">ABOUT ME</p>
              <h2 className="text-4xl font-black mb-8">Developing Real Operational Systems</h2>

              <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                Over the past 1–2 years, I have built multiple enterprise internal systems ranging from
                financial approval workflows, monitoring systems, attendance systems, accounting services,
                and integrations between Telegram, Notion, LDAP, Keycloak, Odoo, Synology, and PostgreSQL.
              </p>

              <p className="text-gray-400 leading-relaxed text-lg">
                My focus is not only building applications, but designing automation workflows,
                backend services, authentication systems, and scalable operational infrastructures.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-5xl font-black mb-2">6+</h3>
                <p className="text-gray-400">Enterprise Projects</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-5xl font-black mb-2">10+</h3>
                <p className="text-gray-400">Integrated Technologies</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-5xl font-black mb-2">24/7</h3>
                <p className="text-gray-400">Automation Systems</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-5xl font-black mb-2">100%</h3>
                <p className="text-gray-400">Workflow Focused</p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-16 text-center">
            <p className="text-blue-400 font-semibold mb-4">TECH STACK</p>
            <h2 className="text-4xl font-black">Skills & Technologies</h2>
          </div>

          <div className="w-full">

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

              <div className="flex flex-wrap gap-4">

                <div className="flex items-center gap-3 rounded-2xl bg-black/40 border border-white/10 px-5 py-4">
                  <SiPython className="text-3xl text-yellow-400" />
                  <span>Python</span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-black/40 border border-white/10 px-5 py-4">
                  <SiReact className="text-3xl text-cyan-300" />
                  <span>React</span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-black/40 border border-white/10 px-5 py-4">
                  <SiDocker className="text-3xl text-cyan-400" />
                  <span>Docker</span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-black/40 border border-white/10 px-5 py-4">
                  <SiPostgresql className="text-3xl text-blue-400" />
                  <span>PostgreSQL</span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-black/40 border border-white/10 px-5 py-4">
                  <SiTelegram className="text-3xl text-blue-500" />
                  <span>Telegram</span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-black/40 border border-white/10 px-5 py-4">
                  <SiNotion className="text-3xl text-white" />
                  <span>Notion</span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-black/40 border border-white/10 px-5 py-4">
                  <SiKeycloak className="text-3xl text-white" />
                  <span>Keycloak</span>
                </div>

              </div>
            </div>

          </div>
        </section>

        <section id="projects" className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-16">
            <p className="text-blue-400 font-semibold mb-4">FEATURED PROJECTS</p>
            <h2 className="text-4xl font-black">Enterprise Systems Portfolio</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-blue-500/40 hover:scale-[1.01] transition duration-500"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-2xl font-bold group-hover:text-blue-400 transition">
                    {project.title}
                  </h3>

                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center font-bold">
                    0{index + 1}
                  </div>
                </div>

                {/* Enterprise Attendance System */}
                {project.title === "Enterprise Attendance System" && (
                  <div className="mb-6">

                    {/* Thumbnail */}
                    <div className="grid grid-cols-2 gap-4">
                      <img
                        src={loginImage}
                        alt="Login"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                      <img
                        src={dashboardImage}
                        alt="Dashboard"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                      <img
                        src={riwayatImage}
                        alt="Riwayat"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                      <img
                        src={metabaseImage}
                        alt="Metabase"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                    </div>
                  </div>
                )}

                {/* Financial Request Approval */}
                {project.title === "Financial Request Approval System" && (
                  <div className="mb-6">
                    {/* Main Image */}
                    <img
                      src={formImage}
                      alt="Form"
                      className="rounded-3xl border border-white/10 w-full h-72 object-cover mb-4 hover:scale-[1.01] transition duration-500"
                    />

                    {/* Thumbnail */}
                    <div className="grid grid-cols-2 gap-4">
                      <img
                        src={sheetImage}
                        alt="Sheet"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                      <img
                        src={telegramImage}
                        alt="Telegram"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />
                    </div>
                  </div>
                )}

                {/* Telegram Bot for Notion Project Management */}
              {project.title === "Telegram Bot for Notion Project Management" && (
                <div className="mb-6">

                  {/* Main Image */}
                  <img
                    src={notionImage}
                    alt="notion"
                    className="rounded-3xl border border-white/10 w-full h-72 object-cover mb-4 hover:scale-[1.01] transition duration-500"
                  />

                  {/* Bottom Image */}
                  <img
                    src={botImage}
                    alt="bot"
                    className="rounded-2xl border border-white/10 w-full h-44 object-cover hover:scale-[1.01] transition duration-500"
                  />

                </div>
              )}

              {/* Odoo Internet Usage Monitoring Module */}
              {project.title === "Odoo Internet Usage Monitoring Module" && (
                <div className="mb-6">

                  {/* Thumbnail Gallery */}
                  <div className="grid grid-cols-2 gap-4">

                    <img
                      src={ologinImage}
                      alt="ologin"
                      className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                    />

                    <img
                      src={odashboardImage}
                      alt="odashboard"
                      className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                    />

                    <img
                      src={ousersImage}
                      alt="ousers"
                      className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                    />

                    <img
                      src={ousageImage}
                      alt="ousage"
                      className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                    />

                  </div>
                </div>
              )}

              {/* Accounting Journal Service */}
                {project.title === "Accounting Journal Service" && (
                  <div className="mb-6">

                    {/* Thumbnail Gallery */}
                    <div className="grid grid-cols-2 gap-4">

                      <img
                        src={ologinImage}
                        alt="ologin"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                      <img
                        src={odashboardImage}
                        alt="odashboard"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                      <img
                        src={jurnalImage}
                        alt="jurnal"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                      <img
                        src={durasiImage}
                        alt="durasi"
                        className="rounded-2xl border border-white/10 h-40 w-full object-cover"
                      />

                    </div>
                  </div>
                )}

                {/* Description */}
                <p className="text-gray-400 leading-relaxed mb-8">
                  {project.description}
                </p>

                {/* Stack */}
                <div className="flex flex-wrap gap-3">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full bg-black/40 border border-white/10 text-sm hover:border-blue-500/40 transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="architecture" className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-16 text-center">
            <p className="text-blue-400 font-semibold mb-4">SYSTEM ARCHITECTURE</p>
            <h2 className="text-4xl font-black">Enterprise Attendance Flow</h2>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-10 overflow-x-auto">
            <div className="min-w-[1000px] flex items-center justify-between gap-6">
              {[
                'Frontend\nLovable',
                'Authentication\nLDAP + Keycloak',
                'Workflow Engine\nSpiffWorkflow',
                'Backend API\nPython Service',
                'Storage\nSynology',
                'Database\nPostgreSQL',
                'Analytics\nMetabase',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6">
                  <div className="w-44 h-32 rounded-3xl bg-black/40 border border-white/10 flex items-center justify-center text-center p-4 whitespace-pre-line font-semibold">
                    {item}
                  </div>

                  {idx !== 6 && (
                    <div className="text-4xl text-blue-400">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="max-w-5xl mx-auto px-6 py-24 text-center">
          <div className="rounded-[40px] border border-white/10 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-16 backdrop-blur-xl">
            <p className="text-blue-400 font-semibold mb-4">LET'S BUILD SOMETHING</p>

            <h2 className="text-5xl font-black mb-6">
              Interested in Enterprise Automation?
            </h2>

            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              I am open to collaboration, system development, workflow automation,
              backend integration, and enterprise operational solutions.
            </p>

            <div className="flex flex-wrap justify-center gap-4">

              {/* Email */}
              <a
                href="mailto:duden.heryana@gmail.com"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                <SiGmail className="text-lg" />
                Email
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/dudenheryana1994/"
                target="_blank"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                <SiGithub className="text-lg" />
                GitHub
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/dudenheryana/"
                target="_blank"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                <SiInstagram className="text-lg text-pink-400" />
                Instagram
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/dudenheryana"
                target="_blank"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                <SiFacebook className="text-lg text-blue-400" />
                Facebook
              </a>

            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
          © 2025 Duden Heryana — Fullstack Automation & Integration Developer
        </footer>
      </div>
    </div>
  );
}
