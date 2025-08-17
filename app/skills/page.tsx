export default function Skills() {
  const frontendSkills = [
    { name: "React", level: 90, color: "bg-blue-500" },
    { name: "Next.js", level: 85, color: "bg-gray-800" },
    { name: "TypeScript", level: 80, color: "bg-blue-600" },
    { name: "JavaScript", level: 95, color: "bg-yellow-500" },
    { name: "HTML5", level: 95, color: "bg-orange-500" },
    { name: "CSS3", level: 90, color: "bg-blue-400" },
    { name: "Tailwind CSS", level: 85, color: "bg-cyan-500" },
    { name: "SASS/SCSS", level: 75, color: "bg-pink-500" }
  ];

  const backendSkills = [
    { name: "Node.js", level: 80, color: "bg-green-600" },
    { name: "Express.js", level: 75, color: "bg-gray-700" },
    { name: "MongoDB", level: 70, color: "bg-green-500" },
    { name: "PostgreSQL", level: 65, color: "bg-blue-700" },
    { name: "GraphQL", level: 60, color: "bg-pink-600" },
    { name: "REST API", level: 85, color: "bg-orange-600" },
    { name: "Firebase", level: 70, color: "bg-yellow-600" },
    { name: "Prisma", level: 65, color: "bg-indigo-600" }
  ];

  const toolsSkills = [
    { name: "Git & GitHub", level: 90, color: "bg-gray-800" },
    { name: "VS Code", level: 95, color: "bg-blue-600" },
    { name: "Figma", level: 80, color: "bg-purple-600" },
    { name: "Adobe XD", level: 75, color: "bg-pink-600" },
    { name: "Docker", level: 60, color: "bg-blue-500" },
    { name: "AWS", level: 55, color: "bg-orange-500" },
    { name: "Vercel", level: 85, color: "bg-black" },
    { name: "Netlify", level: 80, color: "bg-teal-500" }
  ];

  const softSkills = [
    { name: "Problem Solving", description: "Analyze and solve technical problems efficiently and effectively" },
    { name: "Team Collaboration", description: "Work well with developers and designers in team environments" },
    { name: "Time Management", description: "Plan and manage projects to meet deadlines consistently" },
    { name: "Continuous Learning", description: "Stay updated with new technologies and constantly improve skills" },
    { name: "Communication", description: "Explain technical concepts to others in an understandable way" },
    { name: "Creative Thinking", description: "Find innovative solutions to problems and develop new features" }
  ];

  const SkillBar = ({ skill }: { skill: { name: string; level: number; color: string } }) => (
    <div className="mb-6 group">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-semibold text-black">{skill.name}</span>
        <span className="text-sm text-gray-600 font-medium">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
        <div 
          className="bg-black h-3 rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg"
          style={{ width: `${skill.level}%` }}
        >
        </div>
      </div>
    </div>
  );

    return (
    <div className="min-h-screen pt-20 bg-white relative">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        {/* Header */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black">
            My Skills
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The technologies and tools I use to build modern web applications
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300">
              <h2 className="text-2xl font-bold text-black mb-8 flex items-center">
                <span className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mr-4 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </span>
                Frontend Development
              </h2>
              {frontendSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} />
              ))}
            </div>

            {/* Backend */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300">
              <h2 className="text-2xl font-bold text-black mb-8 flex items-center">
                <span className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mr-4 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                  </svg>
                </span>
                Backend Development
              </h2>
              {backendSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} />
              ))}
            </div>

            {/* Tools & Others */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300">
              <h2 className="text-2xl font-bold text-black mb-8 flex items-center">
                <span className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mr-4 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                Tools & Platforms
              </h2>
              {toolsSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} />
              ))}
            </div>
          </div>
        </section>

        {/* Soft Skills */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">
            Soft Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => (
              <div key={index} className="group bg-white border border-gray-200 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:border-black">
                <h3 className="text-lg font-bold text-black mb-3 group-hover:text-gray-600 transition-colors">
                  {skill.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{skill.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Learning Path */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white text-center mb-12">
            Current Learning Path
          </h2>
          <div className="bg-white dark:bg-black border-2 border-black dark:border-white rounded-2xl p-8 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="group text-center bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:border-black dark:hover:border-white">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🚀</div>
                <h3 className="font-bold text-black dark:text-white mb-2">React Native</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Mobile App Development</p>
              </div>
              <div className="group text-center bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:border-black dark:hover:border-white">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">☁️</div>
                <h3 className="font-bold text-black dark:text-white mb-2">Cloud Computing</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">AWS & Google Cloud</p>
              </div>
              <div className="group text-center bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:border-black dark:hover:border-white">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🤖</div>
                <h3 className="font-bold text-black dark:text-white mb-2">AI Integration</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">AI in Web Applications</p>
              </div>
              <div className="group text-center bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:border-black dark:hover:border-white">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🔒</div>
                <h3 className="font-bold text-black dark:text-white mb-2">Web Security</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Application Security</p>
              </div>
            </div>
          </div>
        </section>

      {/* Certifications */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-black dark:text-white mb-12">Certifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6 hover:border-black transition-all">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="font-semibold text-black mb-2">React Developer</h3>
            <p className="text-sm text-gray-600">Meta Professional Certificate</p>
            <p className="text-xs text-gray-500 mt-2">2023</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6 hover:border-black transition-all">
            <div className="text-4xl mb-4">☁️</div>
            <h3 className="font-semibold text-black mb-2">AWS Cloud Practitioner</h3>
            <p className="text-sm text-gray-600">Amazon Web Services</p>
            <p className="text-xs text-gray-500 mt-2">2023</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6 hover:border-black transition-all">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="font-semibold text-black mb-2">Google Analytics</h3>
            <p className="text-sm text-gray-600">Google Digital Marketing</p>
            <p className="text-xs text-gray-500 mt-2">2022</p>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
