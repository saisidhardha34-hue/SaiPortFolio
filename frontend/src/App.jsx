import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Moon, Sun, Github, Linkedin, Mail, 
  ExternalLink, Code, Terminal, Database, ChevronRight, 
  Send, CheckCircle, MapPin, Phone
} from 'lucide-react';

// --- DATA ---
const SKILLS = [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React.js", "Angular"] },
  { category: "Backend & Database", items: ["Java", "SQL", "PL/SQL", "MySQL"] },
  { category: "Soft Skills", items: ["Communication", "Teamwork", "Time Management", "Multitasking"] }
];

const PROJECTS = [
  {
    title: "LevelUp",
    description: "AI-Powered Mind & Body Growth System. Master your code, optimize your health, level up your life.",
    tech: ["HTML", "CSS", "JS", "AI"],
    github: "https://github.com/saisidhardha34",
    live: "https://saisidhardha34-hue.github.io/Level-up/"
  },
  {
    title: "AI GYM TRAINER",
    description: "A very useful website for motivated people to build their desired body physique.",
    tech: ["HTML", "CSS", "JS"],
    github: "https://github.com/saisidhardha34",
    live: "https://saisidhardha34-hue.github.io/gym-world/"
  },
  {
    title: "PitchCraftAI & AI Music",
    description: "PitchCraftAI Presentation Designer and AI Music Recommendation System built as advanced AI mini-projects.",
    tech: ["Python", "AI/ML"],
    github: "https://github.com/saisidhardha34",
    live: "#"
  },
  {
    title: "Online Attendance System",
    description: "An online attendance application integrated with Face Recognition technology.",
    tech: ["Python", "OpenCV", "Database"],
    github: "https://github.com/saisidhardha34",
    live: "#"
  }
];

// --- COMPONENTS ---

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-colors duration-300 ${darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-b border-slate-800' : 'bg-white/90 backdrop-blur-sm border-b border-gray-100'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 font-bold text-xl tracking-tighter">
            <span className="text-blue-600">Sai</span>PortFolio.
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className={`text-sm font-medium transition-colors hover:text-blue-600 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => setDarkMode(!darkMode)} 
              className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-gray-100 text-slate-700 hover:bg-gray-200'}`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button onClick={() => setDarkMode(!darkMode)} className="text-gray-500">
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className={`md:hidden ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${darkMode ? 'text-gray-300 hover:bg-slate-800 hover:text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <p className="text-blue-600 font-medium tracking-wide">👋 Hi, my name is</p>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Sai Sidhardha.
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold opacity-70">
            I'm a Full-Stack Developer.
          </h2>
          <p className="max-w-xl text-lg opacity-80 leading-relaxed mx-auto md:mx-0">
            I'm a Computer Science student with a solid grip on Java, HTML, CSS, and SQL. Currently interning at Future Interns, I'm gaining hands-on experience building real-world projects from end to end.
          </p>
          <div className="flex items-center justify-center md:justify-start space-x-4 pt-4">
            <a href="#projects" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 flex items-center">
              View My Work <ChevronRight size={18} className="ml-1" />
            </a>
            <a href="https://github.com/saisidhardha34" target="_blank" rel="noreferrer" className="p-3 border border-current rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/sai-sidhardha-meegada-b1356638a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="p-3 border border-current rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
        <div className="flex-1 hidden md:flex justify-center relative">
          <div className="w-72 h-72 lg:w-96 lg:h-96 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-teal-500 rounded-full animate-pulse opacity-20 blur-3xl"></div>
            <div className="absolute inset-4 bg-gradient-to-bl from-blue-500 to-cyan-400 rounded-full shadow-2xl flex items-center justify-center overflow-hidden">
               <Code size={100} className="text-white opacity-80" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = ({ darkMode }) => {
  return (
    <section id="about" className={`py-20 ${darkMode ? 'bg-slate-800/50' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-12">
          <h2 className="text-3xl font-bold">About Me</h2>
          <div className={`ml-6 flex-1 h-px ${darkMode ? 'bg-slate-700' : 'bg-gray-300'}`}></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6 text-lg opacity-80 leading-relaxed">
            <p>
              Hello! My name is Meegada Sai Sidhardha, and I am based in Visakhapatnam, India. I am currently pursuing my B.Tech in Computer Science and Engineering at Gayatri Vidya Parishad College.
            </p>
            <p>
              I enjoy both the frontend and backend aspects of web development. Recently, I completed virtual job simulations at JPMorgan Chase & Co. and Deloitte, where I honed my skills in REST APIs, coding, and software engineering workflows.
            </p>
            <p>
              I am actively looking for a fresher role where I can continue to learn, grow, and contribute to building excellent digital products. When I'm not coding, I enjoy fitness and bodybuilding, traveling, and exploring new places!
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Terminal size={20} className="text-blue-600" /> Technical Skills
            </h3>
            <div className="space-y-6">
              {SKILLS.map((skillGroup, index) => (
                <div key={index}>
                  <h4 className="text-sm font-bold uppercase tracking-wider opacity-60 mb-3">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, i) => (
                      <span 
                        key={i} 
                        className={`px-3 py-1 text-sm rounded-full font-medium ${darkMode ? 'bg-slate-700 text-teal-400' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = ({ darkMode }) => {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-12">
          <h2 className="text-3xl font-bold">Some Things I've Built</h2>
          <div className={`ml-6 flex-1 h-px ${darkMode ? 'bg-slate-700' : 'bg-gray-300'}`}></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div 
              key={index} 
              className={`rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 flex flex-col h-full ${darkMode ? 'bg-slate-800 hover:bg-slate-700/80 shadow-lg shadow-black/20' : 'bg-white shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-gray-200/60 border border-gray-100'}`}
            >
              <div className="flex justify-between items-center mb-6">
                <Database size={32} className="text-blue-600" />
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noreferrer" className="opacity-60 hover:opacity-100 hover:text-blue-600 transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer" className="opacity-60 hover:opacity-100 hover:text-blue-600 transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3 hover:text-blue-600 transition-colors cursor-pointer">
                {project.title}
              </h3>
              
              <p className="opacity-70 mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-x-4 gap-y-2 mt-auto pt-4 text-sm font-mono opacity-60">
                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = ({ darkMode }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // Connects to your live Render backend
      const response = await fetch('https://saiportfolio-9tlz.onrender.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      }).catch(() => null); 

      if (response && response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
    
    setTimeout(() => {
      if(status !== 'error') setStatus('idle');
    }, 5000);
  };

  return (
    <section id="contact" className={`py-20 ${darkMode ? 'bg-slate-800/50' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-medium tracking-wide mb-2">What's Next?</p>
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="opacity-80 text-lg max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out. I'm currently looking for any new opportunities, and my inbox is always open!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Let's Connect</h3>
            <p className="opacity-80 mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="space-y-4">
              <div className={`flex items-center p-5 rounded-xl ${darkMode ? 'bg-slate-900 border border-slate-700/50' : 'bg-white shadow-sm border border-gray-100'}`}>
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-teal-500/10 text-teal-500 mr-4">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm opacity-60 mb-1">Email</p>
                  <p className="font-medium">saisidhardha34@gmail.com</p>
                </div>
              </div>

              <div className={`flex items-center p-5 rounded-xl ${darkMode ? 'bg-slate-900 border border-slate-700/50' : 'bg-white shadow-sm border border-gray-100'}`}>
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-teal-500/10 text-teal-500 mr-4">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm opacity-60 mb-1">Phone</p>
                  <p className="font-medium">+91 7842546173</p>
                </div>
              </div>

              <div className={`flex items-center p-5 rounded-xl ${darkMode ? 'bg-slate-900 border border-slate-700/50' : 'bg-white shadow-sm border border-gray-100'}`}>
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-teal-500/10 text-teal-500 mr-4">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm opacity-60 mb-1">Location</p>
                  <p className="font-medium">Visakhapatnam, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <form onSubmit={handleSubmit} className={`p-8 rounded-2xl ${darkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white shadow-2xl shadow-gray-200/50 border border-gray-100'}`}>
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-medium mb-2 opacity-80">Name</label>
              <input 
                type="text" 
                id="name" 
                required
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none transition-all ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border`}
                placeholder="Your Name"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium mb-2 opacity-80">Email</label>
              <input 
                type="email" 
                id="email" 
                required
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none transition-all ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border`}
                placeholder="you@example.com"
              />
            </div>
            <div className="mb-8">
              <label htmlFor="message" className="block text-sm font-medium mb-2 opacity-80">Message</label>
              <textarea 
                id="message" 
                rows="4" 
                required
                value={formData.message}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none transition-all resize-none ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border`}
                placeholder="Hello, I'd like to talk about..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={status === 'submitting'}
              className="w-full py-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <span className="animate-pulse">Sending...</span>
              ) : status === 'success' ? (
                <><CheckCircle size={20} className="mr-2" /> Message Sent!</>
              ) : (
                <><Send size={20} className="mr-2" /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-8 text-center opacity-60 text-sm font-mono">
    <p>Built for Creativity & Innovation</p>
    <p className="mt-2">© 2026 Meegada Sai Sidhardha. All rights reserved.</p>
  </footer>
);

// --- MAIN APP COMPONENT ---
export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#0f172a'; // slate-900
      document.body.style.color = '#f8fafc'; // slate-50
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#0f172a';
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <About darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>
      <Footer />
    </div>
  );
}