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

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden">
      {/* Animated Wavy Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-purple-50" />
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-wave" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-wave2" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-wave" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-fuchsia-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-wave2" style={{ animationDelay: '6s' }} />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold gradient-text">AR</div>
            <div className="hidden md:flex space-x-1">
              {['Home', 'About', 'Education', 'Skills', 'Projects', 'Achievements', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === item.toLowerCase()
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-700 hover:bg-purple-50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fadeInUp">
            <div className="inline-block mb-4 px-6 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium">
              Full-Stack Developer & Tech Innovator
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <span className="gradient-text">Aditya Raj</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            Transforming creative ideas into powerful digital solutions through AI, Cloud Computing, and Scalable Architectures
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-300"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold border-2 border-purple-600 hover:bg-purple-50 transform hover:scale-105 transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>
          <div className="mt-16 flex justify-center gap-8 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">6+</div>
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
          <h2 className="text-5xl font-bold text-center mb-16 gradient-text">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 transform hover:scale-105 transition-all duration-300">
                <h3 className="text-2xl font-bold text-purple-600 mb-4">Current Journey</h3>
                <p className="text-gray-700 leading-relaxed">
                  Pursuing my Master of Computer Applications (MCA) from Lovely Professional University (LPU), Phagwara, Punjab (2025–2027), building upon my Bachelor of Computer Applications (BCA) from Patna College, Patna University (2022–2025).
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 transform hover:scale-105 transition-all duration-300">
                <h3 className="text-2xl font-bold text-purple-600 mb-4">Passion & Drive</h3>
                <p className="text-gray-700 leading-relaxed">
                  I'm deeply driven by transforming creative ideas into powerful, real-world digital solutions. My expertise spans frontend and backend development, cloud-based systems, and AI-driven applications.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-3xl p-8 text-white shadow-2xl transform hover:rotate-1 transition-all duration-300">
                <h3 className="text-3xl font-bold mb-6">What I Do</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold">Design scalable architectures</div>
                      <div className="text-purple-100 text-sm">Building robust, future-proof systems</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold">Develop intelligent APIs</div>
                      <div className="text-purple-100 text-sm">Creating efficient backend solutions</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold">Craft intuitive interfaces</div>
                      <div className="text-purple-100 text-sm">Enhancing user experience through design</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold">Implement AI solutions</div>
                      <div className="text-purple-100 text-sm">Leveraging machine learning for innovation</div>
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
          <h2 className="text-5xl font-bold text-center mb-16 gradient-text">Education</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-600 to-fuchsia-600 hidden md:block"></div>
            
            <div className="space-y-12">
              <div className="md:flex md:justify-end md:w-1/2 md:ml-auto relative">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-purple-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="inline-block px-4 py-1 bg-purple-600 text-white rounded-full text-sm mb-4">
                    2025 – 2027
                  </div>
                  <h3 className="text-2xl font-bold text-purple-600 mb-2">Master of Computer Applications</h3>
                  <div className="text-gray-600 mb-4">Lovely Professional University, Punjab</div>
                  <p className="text-gray-700">Advanced Software Engineering, Cloud Computing, Data Science, and Full-Stack Application Development</p>
                </div>
              </div>

              <div className="md:flex md:justify-start md:w-1/2 md:mr-auto relative">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-purple-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="inline-block px-4 py-1 bg-purple-600 text-white rounded-full text-sm mb-4">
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
          <h2 className="text-5xl font-bold text-center mb-16 gradient-text">Technical Expertise</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {['Go', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C/C++'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'Tailwind CSS', 'React Native', 'HTML5', 'CSS3'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express', 'Gin (Go)', 'REST APIs', 'WebRTC', 'Socket.IO'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Databases</h3>
              <div className="flex flex-wrap gap-2">
                {['PostgreSQL', 'MongoDB', 'MySQL', 'Supabase', 'Redis'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">Cloud & DevOps</h3>
              <div className="flex flex-wrap gap-2">
                {['AWS', 'Docker', 'GitHub Actions', 'CI/CD', 'Nginx'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-purple-600 mb-6">AI/ML</h3>
              <div className="flex flex-wrap gap-2">
                {['TensorFlow', 'Keras', 'OpenCV', 'U-Net', 'NumPy', 'Pandas'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors cursor-default">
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
          <h2 className="text-5xl font-bold text-center mb-16 gradient-text">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Emo.AI',
                subtitle: 'Emotion Detection System',
                tech: 'Python • TensorFlow • React',
                description: 'Real-time facial emotion recognition using CNN and deep learning models with full-stack dashboard.',
                color: 'from-purple-600 to-purple-800'
              },
              {
                title: 'Brainstorm',
                subtitle: 'Collaboration Platform',
                tech: 'Go • WebRTC • Next.js',
                description: 'Discord-like platform with real-time voice/video, collaborative whiteboard using CRDT sync.',
                color: 'from-fuchsia-600 to-pink-600'
              },
              {
                title: 'UHI Detector',
                subtitle: 'Urban Heat Analysis',
                tech: 'Python • Landsat-8 • NumPy',
                description: 'Tool for identifying urban heat zones using satellite imagery and thermal mapping techniques.',
                color: 'from-violet-600 to-purple-700'
              },
              {
                title: 'Building Footprint Extraction',
                subtitle: 'Satellite Segmentation',
                tech: 'TensorFlow • U-Net • ResNet50',
                description: 'Semantic segmentation of satellite images for detecting and segmenting urban structures.',
                color: 'from-purple-700 to-indigo-600'
              },
              {
                title: 'Luxe Roofing',
                subtitle: 'Management System',
                tech: 'Next.js • Supabase • TypeScript',
                description: 'Advanced customer & project management with optimized data models and validation layers.',
                color: 'from-pink-600 to-fuchsia-700'
              },
              {
                title: 'Go Auth Service',
                subtitle: 'Authentication Microservice',
                tech: 'Go • Gin • PostgreSQL • JWT',
                description: 'Production-grade auth service with rate limiting, IP throttling, and role-based access control.',
                color: 'from-indigo-600 to-purple-600'
              }
            ].map((project, index) => (
              <div
                key={project.title}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative p-8 z-10">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-purple-900 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <div className="text-purple-600 group-hover:text-purple-100 transition-colors font-medium">
                      {project.subtitle}
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 group-hover:text-purple-200 transition-colors mb-4 font-mono">
                    {project.tech}
                  </div>
                  <p className="text-gray-700 group-hover:text-white transition-colors leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 gradient-text">Achievements & Recognition</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Hackathon Winner', detail: 'Inter-College Level - AI-based emotion recognition app in 24 hours' },
              { title: 'Certificate of Excellence', detail: 'Outstanding performance in Software Engineering, Patna University 2024' },
              { title: 'Top 10 Finalist', detail: 'LPU CodeRush Hackathon 2025, among 500+ teams' },
              { title: 'Google Cloud Certified', detail: 'Cloud Fundamentals - Hands-on with cloud computing and APIs' },
              { title: 'AWS Academy Graduate', detail: 'Cloud Foundations & Cloud Architecting' },
              { title: 'Microsoft Learn Ambassador', detail: 'Nominated - Engaged in peer mentoring and tech workshops' }
            ].map((achievement, index) => (
              <div
                key={achievement.title}
                className="bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                <p className="text-purple-100">{achievement.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100">
            <h3 className="text-2xl font-bold text-purple-600 mb-6">Certifications</h3>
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
          <h2 className="text-5xl font-bold text-center mb-12 gradient-text">Future Vision</h2>
          <div className="bg-gradient-to-br from-purple-600 via-fuchsia-600 to-pink-600 rounded-3xl p-12 text-white shadow-2xl">
            <p className="text-xl leading-relaxed text-center max-w-4xl mx-auto">
              I aim to evolve as a <span className="font-bold">Full-Stack AI Engineer and Tech Architect</span>, combining my interests in software development, cloud computing, and artificial intelligence to build impactful products. My long-term vision is to contribute to <span className="font-bold">large-scale real-time systems</span> and <span className="font-bold">AI-powered platforms</span> that solve real-world challenges through technology.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 gradient-text">Let's Build Something Amazing</h2>
          <p className="text-xl text-gray-600 mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:adityaraj@example.com"
              className="px-8 py-4 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-300"
            >
              Send Me an Email
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold border-2 border-purple-600 hover:bg-purple-50 transform hover:scale-105 transition-all duration-300"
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