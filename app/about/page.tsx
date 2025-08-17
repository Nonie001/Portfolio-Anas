import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen pt-20 bg-white relative">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-black border-2 border-black flex items-center justify-center shadow-2xl">
            {/* Profile Image Placeholder */}
            <span className="text-6xl">👨‍💻</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate web developer dedicated to creating impressive and efficient digital experiences 
            that bring ideas to life through code.
          </p>
        </section>

        {/* Story Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-black mb-6 flex items-center">
              <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
              My Story
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Starting from a childhood fascination with technology, I've been continuously developing my programming skills 
                with over 3 years of experience in Web Development.
              </p>
              <p className="text-gray-600 leading-relaxed">
                I believe that a great website isn't just about working correctly, but also about creating an excellent user experience 
                and efficiently meeting business requirements.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Currently, I focus on developing skills in Modern Web Technologies and collaborating with teams 
                to create high-quality solutions.
              </p>
            </div>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-black mb-6 flex items-center">
              <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
              My Values
            </h2>
            <div className="space-y-6">
              <div className="flex items-start group">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0 mr-4 group-hover:scale-110 transition-transform shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-black mb-2">Quality First</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Writing clean, well-structured code that's easy to maintain and scale.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0 mr-4 group-hover:scale-110 transition-transform shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-black mb-2">Continuous Learning</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Staying up-to-date with new technologies and constantly improving my skills.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0 mr-4 group-hover:scale-110 transition-transform shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-black mb-2">User-Centered</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Designing and developing with user experience as the primary focus.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">
            Work Experience
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-black rounded-full"></div>
              
              {/* Timeline Items */}
              <div className="space-y-12">
                <div className="relative flex items-center group">
                  <div className="w-16 h-16 bg-black border-2 border-black rounded-full flex items-center justify-center text-white font-bold z-10 shadow-xl group-hover:scale-110 transition-transform">
                    2024
                  </div>
                  <div className="ml-8 bg-white border border-gray-200 rounded-2xl shadow-lg p-6 flex-1 group-hover:shadow-xl transition-all">
                    <h3 className="text-xl font-bold text-black">Senior Frontend Developer</h3>
                    <p className="text-gray-600 font-semibold mb-3">Tech Solutions Co.</p>
                    <p className="text-gray-600 leading-relaxed">
                      Developing large-scale web applications with React and Next.js. Leading team in Architecture design 
                      and system performance optimization.
                    </p>
                  </div>
                </div>
                
                <div className="relative flex items-center group">
                  <div className="w-16 h-16 bg-black border-2 border-black rounded-full flex items-center justify-center text-white font-bold z-10 shadow-xl group-hover:scale-110 transition-transform">
                    2022
                  </div>
                  <div className="ml-8 bg-white border border-gray-200 rounded-2xl shadow-lg p-6 flex-1 group-hover:shadow-xl transition-all">
                    <h3 className="text-xl font-bold text-black">Frontend Developer</h3>
                    <p className="text-gray-600 font-semibold mb-3">Digital Agency Ltd.</p>
                    <p className="text-gray-600 leading-relaxed">
                      Developed websites and applications for diverse clients. 
                      Gained experience working with CMS and E-commerce platforms.
                    </p>
                  </div>
                </div>
                
                <div className="relative flex items-center group">
                  <div className="w-16 h-16 bg-black border-2 border-black rounded-full flex items-center justify-center text-white font-bold z-10 shadow-xl group-hover:scale-110 transition-transform">
                    2021
                  </div>
                  <div className="ml-8 bg-white border border-gray-200 rounded-2xl shadow-lg p-6 flex-1 group-hover:shadow-xl transition-all">
                    <h3 className="text-xl font-bold text-black">Junior Web Developer</h3>
                    <p className="text-gray-600 font-semibold mb-3">Startup Innovation</p>
                    <p className="text-gray-600 leading-relaxed">
                      Started my career in web development. Learned HTML, CSS, JavaScript fundamentals 
                      and worked in an Agile Development environment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-black mb-6 flex items-center">
              <svg className="w-8 h-8 text-black mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              Education
            </h2>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-black mb-2">
                Bachelor of Science (Computer Science)
              </h3>
              <p className="text-gray-600 font-semibold mb-2">
                King Mongkut's University of Technology Thonburi
              </p>
              <p className="text-gray-600">2017-2021 • GPA: 3.45</p>
            </div>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-black mb-6 flex items-center">
              <svg className="w-8 h-8 text-black mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Certifications
            </h2>
            <div className="space-y-4">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow hover:border-black">
                <h3 className="font-bold text-black">React Developer Certificate</h3>
                <p className="text-gray-600 text-sm">Meta Professional Certificate</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow hover:border-black">
                <h3 className="font-bold text-black">AWS Cloud Practitioner</h3>
                <p className="text-gray-600 text-sm">Amazon Web Services</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow hover:border-black">
                <h3 className="font-bold text-black">Google Analytics Certified</h3>
                <p className="text-gray-600 text-sm">Google</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
