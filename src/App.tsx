import { useState, useEffect } from 'react';
import {
  Phone, Mail, MapPin, ExternalLink, Download,
  Code2, Layers, GitBranch, Wrench, TestTube,
  Palette, Globe, Cpu, ChevronDown, Menu, X,
  GraduationCap, Briefcase, User, Home, ArrowUp
} from 'lucide-react';

const NAV_ITEMS = ['Home', 'About', 'Skills', 'Experience', 'Education', 'Contact'];

const SKILLS = {
  'Frontend & UI': ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'DOM', 'AJAX', 'JSON', 'XML'],
  'Frameworks & Libraries': ['Angular (v10–17)', 'RxJS', 'NgRx', 'Angular Material', 'Bootstrap', 'Chart.js', 'NG2 Charts'],
  'Architecture': ['MVC', 'MVVM', 'RESTful APIs', 'Angular HTTPClient'],
  'Testing & Debugging': ['Jasmine', 'Karma', 'Postman', 'Chrome DevTools', 'Hasura Console'],
  'Design Tools': ['Figma', 'InVision'],
  'Version Control': ['Git', 'GitHub', 'GitLab', 'Bitbucket'],
  'IDEs & Tools': ['VS Code', 'WebStorm', 'JSFiddle', 'StackBlitz', 'Cursor AI'],
  'Methodologies': ['Agile', 'Scrum', 'GitHub Copilot', 'Claude', 'Lovable AI'],
};

const SKILL_ICONS: Record<string, React.ReactNode> = {
  'Frontend & UI': <Code2 size={18} />,
  'Frameworks & Libraries': <Layers size={18} />,
  'Architecture': <Globe size={18} />,
  'Testing & Debugging': <TestTube size={18} />,
  'Design Tools': <Palette size={18} />,
  'Version Control': <GitBranch size={18} />,
  'IDEs & Tools': <Wrench size={18} />,
  'Methodologies': <Cpu size={18} />,
};

const EXPERIENCE = [
  {
    role: 'Junior Associate Coordinator',
    company: 'Valmiki Group',
    period: '04-10-2024 – Present',
    type: 'Full-time',
    bullets: [
      'Conducted first-round calls and scheduled client appointments.',
      'Handled agreement renewals and client documentation.',
      'Managed new onboarding processes, including Zoho CRM updates.',
      'Made follow-up calls to ensure lead conversion and client engagement.',
      'Supported sales team with lead management and daily operations.',
      'Coordinated promotional activities and client engagement campaigns.',
      'Maintained associate feedback sheets and FAR tracking logs.',
      'Assisted in organizing and tracking agent training sessions.',
    ],
  },
  {
    role: 'Development Engineer Intern',
    company: 'Edzon Tech Services Pvt. Ltd.',
    period: '20-02-2024 – 28-09-2024',
    type: 'Internship',
    bullets: [
      'Developed new features for the Attendance Guru app, boosting user engagement by 20%.',
      'Conducted market research, leading to a 15% increase in app downloads.',
      'Visited schools and colleges for marketing and sales, generating and converting leads.',
      'Collected and updated student data; managed onboarding by installing devices and distributing ID cards.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'B.Sc – Computers',
    institution: 'Sree Vidyanikethan Institute of Management, Tirupati',
    year: 'Graduated August 2022',
    grade: '6.0 CGPA',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Narayana Junior College',
    year: 'March 2019',
    grade: '6.94',
  },
  {
    degree: 'SSC',
    institution: 'Narayana High School',
    year: 'June 2017',
    grade: '9.0 GPA',
  },
];

function Navbar({ active, onNav, mobileOpen, setMobileOpen }: {
  active: string;
  onNav: (s: string) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#111]/95 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <span className="font-bold text-lg tracking-tight">
            <span className="text-[#E8C519]">B</span>Guru<span className="text-[#E8C519]">.</span>
          </span>
          <ul className="hidden md:flex gap-8">
            {NAV_ITEMS.map(item => (
              <li key={item}>
                <button
                  onClick={() => onNav(item)}
                  className={`nav-link text-sm font-medium transition-colors duration-200 ${active === item ? 'text-[#E8C519] active' : 'text-[#aaa] hover:text-white'}`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {/* Mobile menu */}
      <div className={`mobile-menu fixed inset-y-0 right-0 w-72 bg-[#1a1a1a] z-50 flex flex-col pt-20 px-8 gap-6 md:hidden ${mobileOpen ? 'open' : ''}`}>
        <button onClick={() => setMobileOpen(false)} className="absolute top-5 right-5 text-[#aaa] hover:text-white">
          <X size={22} />
        </button>
        {NAV_ITEMS.map(item => (
          <button
            key={item}
            onClick={() => { onNav(item); setMobileOpen(false); }}
            className={`text-left text-lg font-medium transition-colors ${active === item ? 'text-[#E8C519]' : 'text-[#aaa] hover:text-white'}`}
          >
            {item}
          </button>
        ))}
      </div>
      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileOpen(false)} />}
    </>
  );
}

function HeroSection() {
  return (
    <section id="Home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#111] via-[#161616] to-[#111]" />
      <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-[#E8C519]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-60 h-60 rounded-full bg-[#E8C519]/4 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#E8C519]/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-[#E8C519]/3 pointer-events-none" />

      {/* Grid dots */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, #E8C519 1px, transparent 1px)', backgroundSize: '50px 50px' }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="section-label justify-center mb-6 fade-in-up delay-100">Front-End Developer</p>

        <h1 className="hero-name font-black leading-none mb-6 fade-in-up delay-200"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(3.5rem, 10vw, 7rem)' }}>
          B Guru<br />Sai Tarun
        </h1>

        <p className="text-[#aaa] text-lg leading-relaxed max-w-2xl mx-auto mb-10 fade-in-up delay-300">
          B.Sc. Computer Science graduate passionate about building user-friendly, efficient,
          and scalable web applications. Skilled in Angular, HTML5, CSS3, and JavaScript with
          a keen eye for detail.
        </p>

        <div className="flex flex-wrap gap-4 justify-center fade-in-up delay-400">
          <a
            href="#Contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('Contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-3.5 bg-[#E8C519] text-[#111] font-bold rounded-full text-sm tracking-wide hover:bg-[#F5D840] transition-all duration-200 hover:scale-105 shadow-lg shadow-[#E8C519]/20"
          >
            Get In Touch
          </a>
          <a
            href="#Experience"
            onClick={(e) => { e.preventDefault(); document.getElementById('Experience')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-3.5 border border-[#E8C519]/40 text-[#E8C519] font-semibold rounded-full text-sm tracking-wide hover:bg-[#E8C519]/10 transition-all duration-200"
          >
            View Experience
          </a>
        </div>

        <div className="mt-16 flex justify-center gap-10 fade-in-up delay-500">
          {[
            { label: 'Year of Exp.', value: '2+' },
            { label: 'Skills', value: '30+' },
            { label: 'Projects', value: '5+' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-black text-[#E8C519]">{stat.value}</p>
              <p className="text-xs text-[#888] mt-1 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#About"
        onClick={(e) => { e.preventDefault(); document.getElementById('About')?.scrollIntoView({ behavior: 'smooth' }); }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 floating text-[#E8C519]/60 hover:text-[#E8C519] transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="About" className="py-28 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="section-label mb-5">About Me</p>
          <h2 className="text-4xl font-black mb-6 leading-tight">
            Crafting Digital <span className="text-[#E8C519]">Experiences</span>
          </h2>
          <p className="text-[#aaa] leading-relaxed mb-5 text-base">
            I'm a front-end developer based in Hyderabad, India, with a B.Sc. in Computer Science
            from Sree Vidyanikethan Institute of Management. My passion lies in turning complex problems
            into elegant, user-friendly interfaces.
          </p>
          <p className="text-[#aaa] leading-relaxed mb-8 text-base">
            With hands-on experience in Angular and modern JavaScript frameworks, I focus on writing
            clean, maintainable code that scales. I stay current with AI-assisted development tools
            like GitHub Copilot and Claude to maximize productivity.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <MapPin size={16} />, label: 'Location', value: 'Hyderabad, India' },
              { icon: <Mail size={16} />, label: 'Email', value: 'gurusaitarun999@gmail.com' },
              { icon: <Phone size={16} />, label: 'Phone', value: '+91 88860 76770' },
              { icon: <Globe size={16} />, label: 'Languages', value: 'English, Hindi, Telugu' },
            ].map(info => (
              <div key={info.label} className="flex items-start gap-3 bg-[#1a1a1a] rounded-xl p-4 border border-white/5">
                <span className="text-[#E8C519] mt-0.5">{info.icon}</span>
                <div>
                  <p className="text-xs text-[#666] uppercase tracking-widest mb-0.5">{info.label}</p>
                  <p className="text-sm text-[#ddd] font-medium">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative w-full aspect-square max-w-sm mx-auto">
            {/* Decorative frame */}
            <div className="absolute inset-0 rounded-3xl border-2 border-[#E8C519]/20 rotate-6" />
            <div className="absolute inset-0 rounded-3xl border border-[#E8C519]/10 rotate-3" />
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#E8C519]/20 via-[#1a1a1a] to-[#222] flex items-center justify-center h-full border border-white/10">
              <div className="text-center p-10">
                <div className="w-24 h-24 rounded-full bg-[#E8C519] flex items-center justify-center mx-auto mb-6 text-[#111] font-black text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  BG
                </div>
                <p className="text-[#E8C519] font-bold text-xl mb-1">B Guru Sai Tarun</p>
                <p className="text-[#888] text-sm mb-6">Front-End Developer</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Angular', 'HTML5', 'CSS3', 'JavaScript'].map(tag => (
                    <span key={tag} className="skill-badge text-xs">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="Skills" className="py-28 px-6 bg-[#161616]">
      <div className="max-w-6xl mx-auto">
        <p className="section-label mb-5">Technical Skills</p>
        <h2 className="text-4xl font-black mb-4">
          What I <span className="text-[#E8C519]">Work With</span>
        </h2>
        <p className="text-[#888] mb-14 max-w-xl">
          A comprehensive skill set built through academic projects and professional experience,
          focused on modern front-end technologies.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Object.entries(SKILLS).map(([category, items]) => (
            <div
              key={category}
              className="glow-card bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 hover:border-[#E8C519]/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-9 h-9 rounded-lg bg-[#E8C519]/10 flex items-center justify-center text-[#E8C519]">
                  {SKILL_ICONS[category]}
                </span>
                <h3 className="font-semibold text-sm text-[#ddd]">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map(skill => (
                  <span key={skill} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="Experience" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="section-label mb-5">Work History</p>
        <h2 className="text-4xl font-black mb-14">
          My <span className="text-[#E8C519]">Experience</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-[#E8C519]/15 hidden sm:block" />

          <div className="flex flex-col gap-10">
            {EXPERIENCE.map((exp, i) => (
              <div key={i} className="sm:pl-16 relative">
                <div className="hidden sm:block absolute left-[18px] top-5">
                  <div className="timeline-dot" />
                </div>

                <div className="glow-card bg-[#1a1a1a] rounded-2xl p-7 border border-white/5 hover:border-[#E8C519]/20 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-[#E8C519] font-semibold mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-xs px-3 py-1 rounded-full bg-[#E8C519]/10 text-[#E8C519] border border-[#E8C519]/20 font-medium whitespace-nowrap">
                        {exp.period}
                      </span>
                      <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-[#888] border border-white/10 font-medium">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-2.5">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-3 text-[#aaa] text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E8C519] mt-2 flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section id="Education" className="py-28 px-6 bg-[#161616]">
      <div className="max-w-4xl mx-auto">
        <p className="section-label mb-5">Academic Background</p>
        <h2 className="text-4xl font-black mb-14">
          My <span className="text-[#E8C519]">Education</span>
        </h2>

        <div className="grid gap-6">
          {EDUCATION.map((edu, i) => (
            <div
              key={i}
              className="glow-card bg-[#1a1a1a] rounded-2xl p-7 border border-white/5 hover:border-[#E8C519]/20 transition-all duration-300 flex items-start gap-6"
            >
              <div className="w-14 h-14 rounded-xl bg-[#E8C519]/10 flex items-center justify-center text-[#E8C519] flex-shrink-0">
                <GraduationCap size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-0.5">{edu.degree}</h3>
                <p className="text-[#E8C519] text-sm font-semibold mb-1">{edu.institution}</p>
                <div className="flex flex-wrap gap-4 mt-3">
                  <span className="flex items-center gap-1.5 text-xs text-[#888]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8C519]" />
                    {edu.year}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#888]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8C519]" />
                    Grade: <span className="text-[#E8C519] font-bold ml-1">{edu.grade}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="Contact" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="section-label mb-5">Get In Touch</p>
        <h2 className="text-4xl font-black mb-4">
          Let's <span className="text-[#E8C519]">Connect</span>
        </h2>
        <p className="text-[#888] mb-14 max-w-xl">
          Have a project in mind or just want to say hi? I'm always open to new opportunities and collaborations.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-6">
            {[
              { icon: <Phone size={20} />, label: 'Phone', value: '+91 88860 76770', href: 'tel:+918886076770' },
              { icon: <Mail size={20} />, label: 'Email', value: 'gurusaitarun999@gmail.com', href: 'mailto:gurusaitarun999@gmail.com' },
              { icon: <MapPin size={20} />, label: 'Location', value: 'Hyderabad, Secunderabad, India', href: null },
            ].map(c => (
              <div key={c.label} className="flex items-start gap-5 bg-[#1a1a1a] rounded-2xl p-5 border border-white/5 hover:border-[#E8C519]/20 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#E8C519]/10 flex items-center justify-center text-[#E8C519] group-hover:bg-[#E8C519]/20 transition-colors flex-shrink-0">
                  {c.icon}
                </div>
                <div>
                  <p className="text-xs text-[#666] uppercase tracking-widest mb-1">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="text-[#ddd] font-medium hover:text-[#E8C519] transition-colors text-sm break-all">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-[#ddd] font-medium text-sm">{c.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5">
              <p className="text-xs text-[#666] uppercase tracking-widest mb-3">Languages</p>
              <div className="flex gap-3">
                {['English', 'Hindi', 'Telugu'].map(lang => (
                  <span key={lang} className="skill-badge">{lang}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/5 space-y-5">
            <div>
              <label className="text-xs text-[#666] uppercase tracking-widest block mb-2">Your Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="w-full bg-[#222] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#E8C519]/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-[#666] uppercase tracking-widest block mb-2">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full bg-[#222] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#E8C519]/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-[#666] uppercase tracking-widest block mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full bg-[#222] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#E8C519]/50 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-[#E8C519] text-[#111] font-bold rounded-xl text-sm tracking-wide hover:bg-[#F5D840] transition-all duration-200 hover:scale-[1.01] shadow-lg shadow-[#E8C519]/20"
            >
              {sent ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 text-center">
      <p className="text-[#555] text-sm">
        &copy; {new Date().getFullYear()} <span className="text-[#E8C519]">B Guru Sai Tarun</span>. Crafted with passion.
      </p>
    </footer>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handler = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );
    NAV_ITEMS.forEach(item => {
      const el = document.getElementById(item);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (section: string) => {
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="noise">
      <Navbar
        active={activeNav}
        onNav={scrollTo}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
      <Footer />

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-[#E8C519] text-[#111] rounded-full flex items-center justify-center shadow-lg shadow-[#E8C519]/30 transition-all duration-300 hover:scale-110 z-40 ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
