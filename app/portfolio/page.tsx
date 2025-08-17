import ProjectCard from '@/components/ProjectCard';

export default function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A comprehensive e-commerce platform with inventory management, payment processing, and admin dashboard. Built with modern technologies for optimal performance.",
      image: "/next.svg", // Replace with actual project images
      technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS"],
      githubUrl: "https://github.com/username/ecommerce",
      liveUrl: "https://ecommerce-demo.vercel.app",
      status: "completed" as const,
      featured: true
    },
    {
      title: "Task Management App",
      description: "Real-time task management application with collaborative features, notifications, and progress tracking. Perfect for team productivity.",
      image: "/vercel.svg",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
      githubUrl: "https://github.com/username/taskmanager",
      liveUrl: "https://taskmanager-demo.herokuapp.com",
      status: "completed" as const,
      featured: false
    },
    {
      title: "Restaurant Website",
      description: "Modern restaurant website with online reservation system, menu display, and customer reviews. Fully responsive design.",
      image: "/globe.svg",
      technologies: ["Next.js", "Sanity CMS", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com/username/restaurant",
      liveUrl: "https://restaurant-demo.netlify.app",
      status: "completed" as const,
      featured: false
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather dashboard with interactive charts, forecasting, and location-based weather data from multiple APIs.",
      image: "/file.svg",
      technologies: ["Vue.js", "Chart.js", "OpenWeather API", "CSS3"],
      githubUrl: "https://github.com/username/weather",
      liveUrl: "https://weather-dashboard-demo.surge.sh",
      status: "completed" as const,
      featured: false
    },
    {
      title: "Blog Platform",
      description: "Feature-rich blogging platform with Rich Text Editor, comment system, and social sharing capabilities for content creators.",
      image: "/window.svg",
      technologies: ["Next.js", "MDX", "Prisma", "NextAuth.js", "Vercel"],
      githubUrl: "https://github.com/username/blog",
      liveUrl: "https://blog-platform-demo.vercel.app",
      status: "in-progress" as const,
      featured: true
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio website showcasing projects and skills with beautiful animations and interactive elements.",
      image: "/next.svg",
      technologies: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
      githubUrl: "https://github.com/username/portfolio",
      liveUrl: "https://portfolio-demo.vercel.app",
      status: "completed" as const,
      featured: false
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-black/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-900/5 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-black/3 rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:64px_64px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            {/* Main Title */}
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tight">
                <span className="bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent animate-fade-in">
                  MY
                </span>
              </h1>
              <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
                <span className="text-black animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                  PORTFOLIO
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div className="mb-12 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
                A curated collection of innovative projects showcasing 
                <span className="font-medium text-black"> cutting-edge technologies</span>, 
                creative solutions, and exceptional user experiences.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group">
                <div className="text-3xl font-bold text-black mb-1 group-hover:scale-105 transition-transform">50+</div>
                <div className="text-sm text-gray-600 font-medium">Projects</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group">
                <div className="text-3xl font-bold text-black mb-1 group-hover:scale-105 transition-transform">3+</div>
                <div className="text-sm text-gray-600 font-medium">Years Exp</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group">
                <div className="text-3xl font-bold text-black mb-1 group-hover:scale-105 transition-transform">25+</div>
                <div className="text-sm text-gray-600 font-medium">Clients</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group">
                <div className="text-3xl font-bold text-black mb-1 group-hover:scale-105 transition-transform">100K+</div>
                <div className="text-sm text-gray-600 font-medium">Lines</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{animationDelay: '0.8s'}}>
              <button className="group px-8 py-4 bg-black text-white rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center">
                <span>Explore Projects</span>
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="px-8 py-4 bg-white border-2 border-black text-black rounded-full font-semibold text-lg hover:bg-black hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                View Resume
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-black rounded-full flex justify-center">
            <div className="w-1 h-3 bg-black rounded-full mt-2 animate-pulse"></div>
          </div>
          <p className="text-xs text-gray-600 mt-2 font-medium">SCROLL DOWN</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20">
        {/* Header */}
        <section className="text-center mb-16">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-black/5 border border-gray-200 rounded-full text-sm font-medium text-gray-700 mb-6">
              ✨ Featured Work & Projects
            </span>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button className="px-6 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm">
              All Projects
            </button>
            <button className="px-6 py-3 bg-white border border-gray-300 text-black rounded-full font-semibold hover:bg-gray-50 hover:border-black transition-all duration-300 shadow-md hover:shadow-lg text-sm">
              Web Applications
            </button>
            <button className="px-6 py-3 bg-white border border-gray-300 text-black rounded-full font-semibold hover:bg-gray-50 hover:border-black transition-all duration-300 shadow-md hover:shadow-lg text-sm">
              E-commerce
            </button>
            <button className="px-6 py-3 bg-white border border-gray-300 text-black rounded-full font-semibold hover:bg-gray-50 hover:border-black transition-all duration-300 shadow-md hover:shadow-lg text-sm">
              Full Stack
            </button>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="mb-20">
          {/* Featured Projects First */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold text-black flex items-center">
                <div className="w-3 h-3 bg-black rounded-full mr-4"></div>
                Featured Projects
              </h3>
              <div className="hidden md:flex items-center text-sm text-gray-600">
                <span className="w-8 h-px bg-gray-300 mr-2"></span>
                Handpicked showcases
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.filter(project => project.featured).map((project, index) => (
                <ProjectCard
                  key={`featured-${index}`}
                  title={project.title}
                  description={project.description}
                  image={project.image}
                  technologies={project.technologies}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                  status={project.status}
                  featured={project.featured}
                />
              ))}
            </div>
          </div>

          {/* All Projects */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold text-black flex items-center">
                <div className="w-3 h-3 bg-black rounded-full mr-4"></div>
                All Projects
              </h3>
              <div className="hidden md:flex items-center text-sm text-gray-600">
                <span className="w-8 h-px bg-gray-300 mr-2"></span>
                Complete collection
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <ProjectCard
                  key={`all-${index}`}
                  title={project.title}
                  description={project.description}
                  image={project.image}
                  technologies={project.technologies}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                  status={project.status}
                  featured={project.featured}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gradient-to-r from-gray-50 to-white border-2 border-black rounded-3xl p-12 shadow-2xl mb-20 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.1),transparent_50%)] opacity-30"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 bg-black text-white rounded-full text-sm font-medium mb-4">
                📊 Portfolio Analytics
              </span>
              <h2 className="text-4xl md:text-5xl font-black mb-4 text-black">Project Statistics</h2>
              <p className="text-gray-600 text-lg">My development journey in numbers</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="group">
                <div className="text-5xl md:text-6xl font-black mb-3 text-black group-hover:scale-110 transition-transform">
                  50+
                </div>
                <div className="text-gray-600 font-semibold text-lg">Projects Completed</div>
              </div>
              <div className="group">
                <div className="text-5xl md:text-6xl font-black mb-3 text-black group-hover:scale-110 transition-transform">
                  3+
                </div>
                <div className="text-gray-600 font-semibold text-lg">Years Experience</div>
              </div>
              <div className="group">
                <div className="text-5xl md:text-6xl font-black mb-3 text-black group-hover:scale-110 transition-transform">
                  25+
                </div>
                <div className="text-gray-600 font-semibold text-lg">Happy Clients</div>
              </div>
              <div className="group">
                <div className="text-5xl md:text-6xl font-black mb-3 text-black group-hover:scale-110 transition-transform">
                  100K+
                </div>
                <div className="text-gray-600 font-semibold text-lg">Lines of Code</div>
              </div>
            </div>
          </div>
        </section>

        {/* Technologies Used */}
        <section className="text-center mb-20">
          <div className="mb-12">
            <span className="inline-block px-4 py-2 bg-black text-white rounded-full text-sm font-medium mb-6">
              🛠️ Tech Stack
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
              Technologies I Work With
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Modern tools and frameworks powering exceptional digital experiences
            </p>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "React", icon: "⚛️" },
              { name: "Next.js", icon: "▲" },
              { name: "TypeScript", icon: "📘" },
              { name: "Node.js", icon: "🟢" },
              { name: "MongoDB", icon: "🍃" },
              { name: "PostgreSQL", icon: "🐘" },
              { name: "Tailwind CSS", icon: "🎨" },
              { name: "Express", icon: "🚂" },
              { name: "Socket.io", icon: "🔌" },
              { name: "Prisma", icon: "◇" },
              { name: "Vercel", icon: "▲" },
              { name: "AWS", icon: "☁️" }
            ].map((tech, index) => (
              <div 
                key={index} 
                className="group bg-white border border-gray-200 rounded-2xl shadow-md p-4 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:border-black"
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{tech.icon}</div>
                <div className="font-semibold text-black text-sm">{tech.name}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
