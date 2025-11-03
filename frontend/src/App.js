import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import axios from "axios";
import { Menu, X, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Send, Download, Code, Database, Cpu, Wrench, Users, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-bold tracking-tight" data-testid="logo">
            K. SAI JASMITHA
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="nav-link" data-testid="nav-home">Home</button>
            <button onClick={() => scrollToSection('about')} className="nav-link" data-testid="nav-about">About</button>
            <button onClick={() => scrollToSection('education')} className="nav-link" data-testid="nav-education">Education</button>
            <button onClick={() => scrollToSection('skills')} className="nav-link" data-testid="nav-skills">Skills</button>
            <button onClick={() => scrollToSection('projects')} className="nav-link" data-testid="nav-projects">Projects</button>
            <button onClick={() => scrollToSection('contact')} className="nav-link" data-testid="nav-contact">Contact</button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
            data-testid="mobile-menu-button"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200" data-testid="mobile-menu">
          <div className="px-4 py-3 space-y-2">
            <button onClick={() => scrollToSection('home')} className="mobile-nav-link" data-testid="mobile-nav-home">Home</button>
            <button onClick={() => scrollToSection('about')} className="mobile-nav-link" data-testid="mobile-nav-about">About</button>
            <button onClick={() => scrollToSection('education')} className="mobile-nav-link" data-testid="mobile-nav-education">Education</button>
            <button onClick={() => scrollToSection('skills')} className="mobile-nav-link" data-testid="mobile-nav-skills">Skills</button>
            <button onClick={() => scrollToSection('projects')} className="mobile-nav-link" data-testid="mobile-nav-projects">Projects</button>
            <button onClick={() => scrollToSection('contact')} className="mobile-nav-link" data-testid="mobile-nav-contact">Contact</button>
          </div>
        </div>
      )}
    </nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight" data-testid="hero-name">
              K. SAI JASMITHA
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto" data-testid="hero-title">
              Aspiring Full-Stack Developer
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
              data-testid="hero-contact-button"
            >
              <Mail className="mr-2" size={18} />
              Get In Touch
            </Button>
            <Button
              variant="outline"
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary"
              data-testid="hero-projects-button"
            >
              View Projects
            </Button>
          </div>

          <div className="flex gap-6 justify-center pt-8">
            <a href="mailto:saijasmitha06@gmail.com" className="social-link" data-testid="hero-email-link">
              <Mail size={24} />
            </a>
            <a href="tel:7815938992" className="social-link" data-testid="hero-phone-link">
              <Phone size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" data-testid="hero-linkedin-link">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" data-testid="hero-github-link">
              <Github size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// About Section
const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="section-title" data-testid="about-title">About Me</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed" data-testid="about-content">
            <p>
              I am an aspiring Full-Stack Developer with a strong background in Python, SQL, and modern front-end technologies. Currently pursuing a Bachelor of Technology in Computer Science at Jain University, Bangalore (2026 Batch), I maintain a CGPA of 8.704/10.
            </p>
            <p>
              My experience includes developing scalable applications, including a patient-centered dietary assessment platform and a fully functional e-commerce website. I am dynamic, methodical, and dedicated to building practical, real-world solutions that make a difference.
            </p>
            <p>
              I am actively enhancing my skills in Node.js and React Native to meet modern full-stack development demands and stay at the forefront of web development technologies.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            <div className="stat-card" data-testid="stat-cgpa">
              <div className="stat-value">8.704</div>
              <div className="stat-label">CGPA</div>
            </div>
            <div className="stat-card" data-testid="stat-projects">
              <div className="stat-value">2+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-card" data-testid="stat-certifications">
              <div className="stat-value">4+</div>
              <div className="stat-label">Certifications</div>
            </div>
            <div className="stat-card" data-testid="stat-technologies">
              <div className="stat-value">10+</div>
              <div className="stat-label">Technologies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Education Section
const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering",
      institution: "Jain (Deemed-to-be University), Bangalore",
      duration: "2022 - 2026",
      score: "CGPA: 8.704/10",
      status: "6th Semester (Ongoing)"
    },
    {
      degree: "Intermediate (XII)",
      field: "PCM (Physics, Chemistry, Mathematics)",
      institution: "Sri Chaitanya Junior College",
      duration: "2020 - 2022",
      score: "97.7%",
      status: "Completed"
    },
    {
      degree: "High School (X)",
      field: "AP State Board",
      institution: "Sri Chaitanya Techno School",
      duration: "2019 - 2020",
      score: "100%",
      status: "Completed"
    }
  ];

  return (
    <section id="education" className="py-20" data-testid="education-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" data-testid="education-title">Education</h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="education-card" data-testid={`education-item-${index}`}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1" data-testid={`education-degree-${index}`}>{edu.degree}</h3>
                  <p className="text-gray-700 font-medium mb-2" data-testid={`education-field-${index}`}>{edu.field}</p>
                  <p className="text-gray-600" data-testid={`education-institution-${index}`}>{edu.institution}</p>
                </div>
                <div className="mt-4 md:mt-0 md:text-right">
                  <p className="text-sm text-gray-500 mb-1" data-testid={`education-duration-${index}`}>{edu.duration}</p>
                  <p className="font-bold text-lg" data-testid={`education-score-${index}`}>{edu.score}</p>
                  <p className="text-sm text-gray-600 mt-1" data-testid={`education-status-${index}`}>{edu.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Skills Section
const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await axios.get(`${API}/skills`);
      setSkills(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching skills:', error);
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: 'All', icon: Cpu },
    { id: 'programming', name: 'Programming', icon: Code },
    { id: 'web', name: 'Web Dev', icon: ExternalLink },
    { id: 'database', name: 'Database', icon: Database },
    { id: 'tools', name: 'Tools', icon: Wrench },
    { id: 'soft-skills', name: 'Soft Skills', icon: Users }
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  const getCategoryIcon = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : Cpu;
  };

  return (
    <section id="skills" className="py-20 bg-gray-50" data-testid="skills-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" data-testid="skills-title">Skills & Expertise</h2>
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`skill-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                data-testid={`skill-filter-${cat.id}`}
              >
                <IconComponent size={18} />
                {cat.name}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="text-center py-12" data-testid="skills-loading">Loading skills...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {filteredSkills.map((skill, index) => {
              const IconComponent = getCategoryIcon(skill.category);
              return (
                <div key={skill.id} className="skill-card" data-testid={`skill-item-${index}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="skill-icon">
                        <IconComponent size={20} />
                      </div>
                      <h3 className="font-semibold" data-testid={`skill-name-${index}`}>{skill.name}</h3>
                    </div>
                    <span className="text-sm font-bold" data-testid={`skill-proficiency-${index}`}>{skill.proficiency}%</span>
                  </div>
                  <div className="skill-progress-bar">
                    <div 
                      className="skill-progress-fill" 
                      style={{ width: `${skill.proficiency}%` }}
                      data-testid={`skill-progress-${index}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

// Projects Section
const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API}/projects`);
      setProjects(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setLoading(false);
    }
  };

  return (
    <section id="projects" className="py-20" data-testid="projects-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" data-testid="projects-title">Projects & Experience</h2>
        
        {loading ? (
          <div className="text-center py-12" data-testid="projects-loading">Loading projects...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <div key={project.id} className="project-card" data-testid={`project-item-${index}`}>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-2xl font-bold" data-testid={`project-title-${index}`}>{project.title}</h3>
                    <span className={`project-status ${project.status === 'ongoing' ? 'ongoing' : 'completed'}`} data-testid={`project-status-${index}`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed" data-testid={`project-description-${index}`}>
                    {project.description}
                  </p>

                  <div>
                    <h4 className="font-semibold mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, fIndex) => (
                        <li key={fIndex} className="text-sm text-gray-600 flex items-start" data-testid={`project-feature-${index}-${fIndex}`}>
                          <span className="mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, tIndex) => (
                        <span key={tIndex} className="tech-badge" data-testid={`project-tech-${index}-${tIndex}`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-sm text-gray-500" data-testid={`project-duration-${index}`}>
                      {project.startDate} - {project.endDate || 'Present'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-10" data-testid="certifications-title">Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              { name: 'Artificial Intelligence Fundamentals', provider: 'IBM' },
              { name: 'Python Basics', provider: 'Coursera' },
              { name: 'An Introduction to Interactive Programming in Python', provider: 'Coursera' },
              { name: 'Building Web Applications in PHP', provider: 'Coursera' }
            ].map((cert, index) => (
              <div key={index} className="certification-card" data-testid={`certification-item-${index}`}>
                <h4 className="font-semibold" data-testid={`certification-name-${index}`}>{cert.name}</h4>
                <p className="text-sm text-gray-600" data-testid={`certification-provider-${index}`}>{cert.provider}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success('Message sent successfully! I will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" data-testid="contact-title">Get In Touch</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Let's Connect</h3>
              <p className="text-gray-700 leading-relaxed">
                I'm always open to discussing new opportunities, collaborations, or just having a chat about technology. Feel free to reach out!
              </p>
            </div>

            <div className="space-y-4">
              <div className="contact-info-item" data-testid="contact-email">
                <Mail className="contact-icon" />
                <div>
                  <div className="font-semibold">Email</div>
                  <a href="mailto:saijasmitha06@gmail.com" className="text-gray-600 hover:text-black transition-colors">
                    saijasmitha06@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-info-item" data-testid="contact-phone">
                <Phone className="contact-icon" />
                <div>
                  <div className="font-semibold">Phone</div>
                  <a href="tel:7815938992" className="text-gray-600 hover:text-black transition-colors">
                    +91 7815938992
                  </a>
                </div>
              </div>

              <div className="contact-info-item" data-testid="contact-location">
                <MapPin className="contact-icon" />
                <div>
                  <div className="font-semibold">Location</div>
                  <p className="text-gray-600">Anantapur, Andhra Pradesh, India</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link-large" data-testid="contact-linkedin">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link-large" data-testid="contact-github">
                <Github size={24} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="contact-form" data-testid="contact-form">
              <div>
                <label htmlFor="name" className="form-label">Name</label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your name"
                  data-testid="contact-form-name"
                />
              </div>

              <div>
                <label htmlFor="email" className="form-label">Email</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="your.email@example.com"
                  data-testid="contact-form-email"
                />
              </div>

              <div>
                <label htmlFor="subject" className="form-label">Subject</label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="What's this about?"
                  data-testid="contact-form-subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="form-label">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
                  rows={5}
                  placeholder="Your message..."
                  data-testid="contact-form-message"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full"
                data-testid="contact-form-submit"
              >
                {submitting ? 'Sending...' : (
                  <>
                    <Send className="mr-2" size={18} />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-black text-white py-8" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <p className="text-sm" data-testid="footer-copyright">
            © {new Date().getFullYear()} K. Sai Jasmitha. All rights reserved.
          </p>
          <p className="text-sm text-gray-400" data-testid="footer-tagline">
            Built with React, FastAPI, and MongoDB
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main Home Component
const Home = () => {
  return (
    <div data-testid="home-page">
      <Navigation />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

// Main App Component
function App() {
  return (
    <div className="App">
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;