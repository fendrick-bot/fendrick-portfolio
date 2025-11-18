'use client'

import { useEffect, useState } from 'react'

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      
      const sections = ['home', 'about', 'education', 'skills', 'projects', 'achievements', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const [openAchievement, setOpenAchievement] = useState<number | null>(null)

  const achievements = [
    {
      title: 'Hackathon Winner',
      issuer: 'Inter-College AI Cup',
      date: '2024',
      detail:
        'Built a real-time emotion recognition prototype that placed first. I led the model integration and frontend dashboard which displayed live metrics and model confidence.',
      link: '#'
    },
    {
      title: 'Certificate of Excellence',
      issuer: 'Patna University',
      date: '2024',
      detail:
        'Awarded for outstanding performance in Software Engineering. Recognized for top project submission and academic excellence across core modules.',
      link: '#'
    },
    {
      title: 'Top 10 Finalist',
      issuer: 'LPU CodeRush',
      date: '2025',
      detail:
        'Reached finals among 500+ teams for a scalable collaboration platform. Focused on real-time data sync, horizontal scaling, and UX polish.',
      link: '#'
    },
    {
      title: 'Google Cloud Certified',
      issuer: 'Google',
      date: '2024',
      detail:
        'Hands-on certification covering cloud fundamentals, storage, compute, and networking. Applied cloud patterns in multiple personal projects.',
      link: '#'
    },
    {
      title: 'AWS Academy Graduate',
      issuer: 'AWS Academy',
      date: '2024',
      detail:
        'Completed AWS Academy sequence with focus on cloud architecting and infrastructure best practices for production systems.',
      link: '#'
    },
    {
      title: 'Microsoft Learn Ambassador',
      issuer: 'Microsoft Learn',
      date: '2025',
      detail:
        'Nominated for community engagement and peer mentoring; organized hands-on workshops and demo sessions on cloud and ML topics.',
      link: '#'
    }
  ]

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden">
      {/* Simplified subtle background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-purple-50 opacity-60" />
      </div>

      {/* Centered floating navigation (minimal) */}
      <nav className="fixed left-1/2 top-6 z-50 transform -translate-x-1/2">
        <div className="nav-floating flex items-center gap-2">
          <div className="text-lg font-semibold gradient-underline px-2">AR</div>
          <div className="hidden sm:flex items-center gap-1">
            {['Home', 'About', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm px-3 py-2 rounded-md transition ${
                  activeSection === item.toLowerCase()
                    ? 'bg-purple-50 text-purple-600 font-medium'
                    : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
            <div className="animate-fadeInUp">
            <div className="inline-block mb-4 px-6 py-2 chip bg-accent text-purple-700 text-sm font-medium" style={{background: 'var(--accent)'}}>
              Full-Stack Developer & Tech Innovator
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <span className="">Aditya Raj</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            Transforming creative ideas into powerful digital solutions through AI, Cloud Computing, and Scalable Architectures
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={() => scrollToSection('projects')}
              className="btn-primary"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-ghost"
            >
              Get In Touch
            </button>
          </div>
            <div className="mt-12 flex justify-center gap-8 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
            <div className="text-center">
              <div className="text-3xl font-semibold text-purple-600">6+</div>
              <div className="text-gray-600 text-sm">Major Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">10+</div>
              <div className="text-gray-600 text-sm">Technologies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">5+</div>
              <div className="text-gray-600 text-sm">Certifications</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-12">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="text-2xl font-semibold text-purple-600 mb-2">Current Journey</h3>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Pursuing Master of Computer Applications (MCA) at Lovely Professional University (2025–2027). Previously completed BCA from Patna College (2022–2025). Focus areas: full-stack systems, cloud-native design, and ML-enabled pipelines.
                </p>
              </div>
              <div className="card p-6">
                <h3 className="text-2xl font-semibold text-purple-600 mb-2">Passion & Drive</h3>
                <p className="text-gray-700 leading-relaxed text-sm">
                  I build pragmatic products combining clean UX and reliable backends. I enjoy shipping features end-to-end — from ideation and data modeling to deployment and monitoring.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="card card-3d p-6">
                <h3 className="text-3xl font-bold mb-4">What I Do</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" style={{background:'var(--primary)'}}></div>
                    <div>
                      <div className="font-semibold">Design scalable architectures</div>
                      <div className="text-muted text-xs">Event-driven, microservices, and serverless-first approaches</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" style={{background:'var(--primary)'}}></div>
                    <div>
                      <div className="font-semibold">Develop intelligent APIs</div>
                      <div className="text-muted text-xs">Versioned, documented, and secure APIs with observability</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" style={{background:'var(--primary)'}}></div>
                    <div>
                      <div className="font-semibold">Craft intuitive interfaces</div>
                      <div className="text-muted text-xs">Accessible and responsive UIs using React/Next and design systems</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 bg-gradient-to-b from-purple-50/50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-12">Education</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-600 to-fuchsia-600 hidden md:block"></div>
            
            <div className="space-y-12">
              <div className="md:flex md:justify-end md:w-1/2 md:ml-auto relative">
                <div className="bg-white rounded-md p-6 shadow border border-gray-100 transition-all duration-200 transform hover:-translate-y-1">
                  <div className="inline-block px-4 py-1 bg-purple-600 text-white rounded-sm text-sm mb-4">
                    2025 – 2027
                  </div>
                  <h3 className="text-2xl font-bold text-purple-600 mb-2">Master of Computer Applications</h3>
                  <div className="text-gray-600 mb-4">Lovely Professional University, Punjab</div>
                  <p className="text-gray-700">Advanced Software Engineering, Cloud Computing, Data Science, and Full-Stack Application Development</p>
                </div>
              </div>

              <div className="md:flex md:justify-start md:w-1/2 md:mr-auto relative">
                <div className="bg-white rounded-md p-6 shadow border border-gray-100 transition-all duration-200 transform hover:-translate-y-1">
                  <div className="inline-block px-4 py-1 bg-purple-600 text-white rounded-sm text-sm mb-4">
                    2022 – 2025
                  </div>
                  <h3 className="text-2xl font-bold text-purple-600 mb-2">Bachelor of Computer Applications</h3>
                  <div className="text-gray-600 mb-4">Patna College, Patna University, Bihar</div>
                  <p className="text-gray-700">Programming (C, C++, Java, Python), DBMS, Software Engineering, Operating Systems, Computer Networks, Web Development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-12">Technical Expertise</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-md shadow border border-gray-100 transition-all duration-200">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {['Go', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C/C++'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-md text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-md shadow border border-gray-100 transition-all duration-200">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'Tailwind CSS', 'React Native', 'HTML5', 'CSS3'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-md text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-md shadow border border-gray-100 transition-all duration-200">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express', 'Gin (Go)', 'REST APIs', 'WebRTC', 'Socket.IO'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-md text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-md shadow border border-gray-100 transition-all duration-200">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Databases</h3>
              <div className="flex flex-wrap gap-2">
                {['PostgreSQL', 'MongoDB', 'MySQL', 'Supabase', 'Redis'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-md text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-md shadow border border-gray-100 transition-all duration-200">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Cloud & DevOps</h3>
              <div className="flex flex-wrap gap-2">
                {['AWS', 'Docker', 'GitHub Actions', 'CI/CD', 'Nginx'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-md text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-md shadow border border-gray-100 transition-all duration-200">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">AI/ML</h3>
              <div className="flex flex-wrap gap-2">
                {['TensorFlow', 'Keras', 'OpenCV', 'U-Net', 'NumPy', 'Pandas'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-md text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gradient-to-b from-white to-purple-50/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-12">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Emo.AI',
                subtitle: 'Emotion Detection System',
                tech: 'Python • TensorFlow • React',
                duration: '2024',
                role: 'Lead developer (ML + Frontend)',
                features: ['Real-time face detection', 'CNN-based emotion classifier', 'Dashboard with analytics'],
                description: 'Real-time facial emotion recognition platform with a production dashboard for analytics and model monitoring.',
                link: '#',
                color: 'from-purple-600 to-purple-800'
              },
              {
                title: 'Brainstorm',
                subtitle: 'Collaboration Platform',
                tech: 'Go • WebRTC • Next.js',
                duration: '2023–2024',
                role: 'Backend & realtime engineer',
                features: ['Low-latency voice/video', 'CRDT collaborative whiteboard', 'Horizontal scaling with Go services'],
                description: 'A collaborative app enabling real-time audio/video and a synchronized whiteboard using CRDTs for conflict-free collaboration.',
                link: '#',
                color: 'from-fuchsia-600 to-pink-600'
              },
              {
                title: 'UHI Detector',
                subtitle: 'Urban Heat Analysis',
                tech: 'Python • Landsat-8 • NumPy',
                duration: '2023',
                role: 'Data engineer',
                features: ['Satellite preprocessing', 'Thermal anomaly detection', 'GeoJSON visualizations'],
                description: 'Pipeline to process Landsat-8 imagery and extract urban heat island metrics with map-based visualizations.',
                link: '#',
                color: 'from-violet-600 to-purple-700'
              },
              {
                title: 'Building Footprint Extraction',
                subtitle: 'Satellite Segmentation',
                tech: 'TensorFlow • U-Net • ResNet50',
                duration: '2022',
                role: 'Research & model training',
                features: ['U-Net semantic segmentation', 'Post-processing for vector export', 'Accuracy improvements using ResNet backbone'],
                description: 'Semantic segmentation project to detect and vectorize building footprints from aerial imagery using U-Net.',
                link: '#',
                color: 'from-purple-700 to-indigo-600'
              },
              {
                title: 'Luxe Roofing',
                subtitle: 'Management System',
                tech: 'Next.js • Supabase • TypeScript',
                duration: '2024',
                role: 'Full-stack engineer',
                features: ['Customer & project management', 'Role-based access', 'Automated invoicing workflows'],
                description: 'Business management application for contractors with customer and project tracking, and automated billing.',
                link: '#',
                color: 'from-pink-600 to-fuchsia-700'
              },
              {
                title: 'Go Auth Service',
                subtitle: 'Authentication Microservice',
                tech: 'Go • Gin • PostgreSQL • JWT',
                duration: '2024',
                role: 'Backend architect',
                features: ['JWT auth', 'Rate limiting', 'IP throttling & RBAC'],
                description: 'Lightweight authentication microservice supporting JWT, rate limits, and role-based access control for distributed systems.',
                link: '#',
                color: 'from-indigo-600 to-purple-600'
              }
            ].map((project, index) => (
              <div
                key={project.title}
                className="group relative bg-white card card-3d overflow-hidden transition-all duration-300"
              >
                <div className={`absolute inset-0 ${project.color} opacity-6`}></div>
                <div className="relative p-6 z-10">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-purple-900 transition-colors">
                      {project.title}
                    </h3>
                    <div className="text-purple-600 transition-colors font-medium">{project.subtitle} · <span className="text-sm text-muted">{project.duration}</span></div>
                  </div>
                  <div className="text-sm text-gray-500 transition-colors mb-4 font-mono">
                    {project.tech}
                  </div>
                  <p className="text-gray-700 transition-colors leading-relaxed mb-3">
                    {project.features ? project.features.join(' · ') : project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted">Role: <span className="text-gray-800">{project.role}</span></div>
                    {project.link && (
                      <a href={project.link} className="text-sm btn-ghost" aria-label={`Open ${project.title}`}>
                        View
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-12">Achievements & Recognition</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((a, idx) => (
                <div
                  key={a.title}
                  className={`card achievement p-4 cursor-pointer ${openAchievement === idx ? 'expanded' : ''}`}
                  onClick={() => setOpenAchievement(openAchievement === idx ? null : idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setOpenAchievement(openAchievement === idx ? null : idx)
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={openAchievement === idx}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{a.title}</h3>
                      <div className="text-sm text-muted">{a.issuer} · {a.date}</div>
                    </div>
                    <div className={`chev ${openAchievement === idx ? 'rotate' : ''}`} aria-hidden>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  <div className="achievement-content mt-3" style={{ maxHeight: openAchievement === idx ? '260px' : '0' }}>
                    <p className="text-sm text-gray-700 mb-3">{a.detail}</p>
                    {a.link && (
                      <a href={a.link} className="btn-ghost text-sm inline-block" onClick={(e) => e.stopPropagation()}>
                        View details
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

          <div className="mt-12 bg-white p-6 rounded-md shadow border border-gray-100">
            <h3 className="text-2xl font-bold text-purple-600 mb-4">Certifications</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Full-Stack Web Development (React + Node.js)',
                'Go (Golang) Microservices and REST APIs',
                'Deep Learning with TensorFlow',
                'Database Design and Optimization'
              ].map((cert) => (
                <div key={cert} className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 transition-colors">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Future Goals Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-purple-50/50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-8">Future Vision</h2>
          <div className="bg-purple-600 rounded-md p-8 text-white shadow-md">
            <p className="text-lg leading-relaxed text-center max-w-4xl mx-auto">
              I aim to evolve as a <span className="font-bold">Full-Stack AI Engineer and Tech Architect</span>, combining my interests in software development, cloud computing, and artificial intelligence to build impactful products. My long-term vision is to contribute to <span className="font-bold">large-scale real-time systems</span> and <span className="font-bold">AI-powered platforms</span> that solve real-world challenges through technology.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 gradient-underline">Let's Build Something Amazing</h2>
          <p className="text-xl text-gray-600 mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:adityaraj@example.com"
              className="px-8 py-4 bg-purple-600 text-white rounded-md font-semibold hover:bg-purple-700 transform hover:scale-105 transition-all duration-200 shadow"
            >
              Send Me an Email
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-purple-600 rounded-md font-semibold border border-gray-200 hover:bg-purple-50 transform hover:scale-105 transition-all duration-200"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-purple-100">
        <div className="max-w-6xl mx-auto text-center text-gray-600">
          <p>© 2025 Aditya Raj. Crafted with passion and innovation.</p>
        </div>
      </footer>
    </div>
  )
}