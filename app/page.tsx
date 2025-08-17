import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section - Black Theme */}
      <section className="relative overflow-hidden bg-black dark:bg-white min-h-screen flex items-center">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 bg-grid-white/[0.02] dark:bg-grid-black/[0.02] bg-[size:40px_40px] animate-pulse" />
        
        {/* Floating Geometric Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large Floating Cube */}
          <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-white/10 to-white/5 dark:from-black/10 dark:to-black/5 rounded-3xl backdrop-blur-sm border border-white/10 dark:border-black/10 animate-float-slow transform rotate-12 hover:rotate-45 transition-transform duration-700" />
          
          {/* Medium Floating Rectangle */}
          <div className="absolute top-1/2 right-40 w-24 h-16 bg-gradient-to-br from-white/15 to-white/5 dark:from-black/15 dark:to-black/5 rounded-2xl backdrop-blur-sm border border-white/20 dark:border-black/20 animate-float-medium transform -rotate-12" />
          
          {/* Small Floating Circle */}
          <div className="absolute top-32 right-1/3 w-20 h-20 bg-gradient-to-br from-white/20 to-white/10 dark:from-black/20 dark:to-black/10 rounded-full backdrop-blur-sm border border-white/30 dark:border-black/30 animate-float-fast" />
          
          {/* Tiny Floating Dots */}
          <div className="absolute top-60 right-32 w-4 h-4 bg-white/40 dark:bg-black/40 rounded-full animate-float-tiny animate-pulse" />
          <div className="absolute top-80 right-60 w-6 h-6 bg-white/30 dark:bg-black/30 rounded-full animate-float-tiny-delayed" />
          <div className="absolute top-40 right-80 w-3 h-3 bg-white/50 dark:bg-black/50 rounded-full animate-float-micro" />
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32 z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="lg:w-1/2 animate-fade-in-left">
              <div className="mb-8">
                <div className="inline-flex items-center px-6 py-3 bg-white/10 dark:bg-black/10 backdrop-blur-sm border border-white/20 dark:border-black/20 rounded-full text-sm font-medium mb-6 animate-scale-in hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-300">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
                  <span className="text-white dark:text-black">Available for new projects</span>
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 text-white dark:text-black leading-none animate-fade-in-up tracking-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-gray-400 to-gray-600 dark:from-gray-600 dark:to-gray-400 bg-clip-text text-transparent">
                  Anas
                </span>
              </h1>
              
              <div className="mb-8 animate-fade-in-up">
                <h2 className="text-2xl md:text-3xl lg:text-4xl mb-4 text-gray-200 dark:text-gray-800 font-bold">
                  Full Stack Developer
                </h2>
                <h3 className="text-xl md:text-2xl text-gray-400 dark:text-gray-600 font-medium">
                  & SEO Performance Specialist
                </h3>
              </div>
              
              <p className="text-lg md:text-xl mb-10 text-gray-300 dark:text-gray-700 leading-relaxed max-w-2xl animate-fade-in-up">
                I craft lightning-fast, SEO-optimized web experiences that dominate search rankings 
                and convert visitors into loyal customers. Let's build something extraordinary.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 animate-fade-in-up">
                <Link
                  href="/portfolio"
                  className="group relative bg-white dark:bg-black text-black dark:text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white to-gray-100 dark:from-black dark:to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="relative z-10">Explore My Work</span>
                  <svg className="relative z-10 ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                
                <Link
                  href="/contact"
                  className="group relative border-2 border-white/30 dark:border-black/30 hover:border-white dark:hover:border-black text-white dark:text-black px-8 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center backdrop-blur-sm hover:bg-white/10 dark:hover:bg-black/10"
                >
                  <span className="relative z-10">Let's Connect</span>
                  <svg className="relative z-10 ml-3 w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </Link>
              </div>
            </div>
            
            {/* Revolutionary 3D Tech Animation */}
            <div className="lg:w-1/2 flex justify-center animate-fade-in-right">
              <div className="relative w-96 h-96 lg:w-[500px] lg:h-[500px] perspective-container">
                
                {/* 3D Central Core */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-80 h-80 animate-3d-rotate">
                    {/* Outer Ring */}
                    <div className="absolute inset-0 border-2 border-white/20 dark:border-black/20 rounded-full animate-3d-sphere">
                      <div className="absolute inset-4 border border-white/10 dark:border-black/10 rounded-full"></div>
                      <div className="absolute inset-8 border border-white/5 dark:border-black/5 rounded-full"></div>
                    </div>
                    
                    {/* Central Hub - 3D Cube */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-32 h-32 animate-3d-cube">
                        {/* Cube faces */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 dark:from-black/20 dark:to-black/5 rounded-2xl backdrop-blur-xl border border-white/30 dark:border-black/30 transform-gpu">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <svg className="w-16 h-16 text-white dark:text-black animate-3d-float" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* 3D Orbiting Tech Icons */}
                
                {/* React - 3D Orbit */}
                <div className="absolute top-1/2 left-1/2 w-16 h-16 animate-3d-orbit">
                  <div className="relative w-full h-full bg-gradient-to-br from-blue-500/30 to-blue-600/20 rounded-2xl backdrop-blur-sm border border-blue-400/40 flex items-center justify-center hover:scale-110 transition-transform duration-500 shadow-lg shadow-blue-500/20">
                    <svg className="w-8 h-8 text-blue-400 animate-3d-float" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.099 2.21-.099zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"/>
                    </svg>
                  </div>
                </div>
                
                {/* Next.js - 3D Spiral */}
                <div className="absolute top-1/2 left-1/2 w-15 h-15 animate-3d-spiral">
                  <div className="relative w-full h-full bg-gradient-to-br from-gray-700/30 to-gray-800/20 rounded-2xl backdrop-blur-sm border border-gray-600/40 flex items-center justify-center hover:scale-110 transition-transform duration-500 shadow-lg shadow-gray-500/20">
                    <div className="relative w-8 h-8 animate-3d-rotate">
                      {/* Next.js Logo - Simplified */}
                      <svg className="w-full h-full text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.5 0C5.149 0 0 5.149 0 11.5S5.149 23 11.5 23 23 17.851 23 11.5 17.851 0 11.5 0zm6.062 18.792c-.196.306-.539.428-.872.428-.335 0-.676-.122-.872-.428L12 14.5l-3.818 4.292c-.196.306-.537.428-.872.428s-.676-.122-.872-.428c-.197-.306-.197-.802 0-1.108L9.5 13.5 5.938 9.316c-.197-.306-.197-.802 0-1.108.392-.612 1.352-.612 1.744 0L11.5 12.5l3.818-4.292c.392-.612 1.352-.612 1.744 0 .197.306.197.802 0 1.108L13.5 13.5l3.562 4.184c.197.306.197.802 0 1.108z"/>
                      </svg>
                      {/* N character overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">N</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Node.js - 3D Wave */}
                <div className="absolute top-1/2 left-1/2 w-17 h-17 animate-3d-wave">
                  <div className="relative w-full h-full bg-gradient-to-br from-green-500/30 to-green-600/20 rounded-2xl backdrop-blur-sm border border-green-400/40 flex items-center justify-center hover:scale-110 transition-transform duration-500 shadow-lg shadow-green-500/20">
                    <svg className="w-8 h-8 text-green-400 animate-3d-sphere" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.570,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.575-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"/>
                    </svg>
                  </div>
                </div>
                
                {/* TypeScript - 3D Orbit Reverse */}
                <div className="absolute top-1/2 left-1/2 w-15 h-15 animate-3d-orbit-reverse">
                  <div className="relative w-full h-full bg-gradient-to-br from-blue-600/30 to-blue-700/20 rounded-2xl backdrop-blur-sm border border-blue-500/40 flex items-center justify-center hover:scale-110 transition-transform duration-500 shadow-lg shadow-blue-600/20">
                    <span className="text-blue-500 font-bold text-lg animate-3d-cube">TS</span>
                  </div>
                </div>
                
                {/* 3D Connecting Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-20 left-20 w-2 h-2 bg-white/40 dark:bg-black/40 rounded-full animate-3d-float"></div>
                  <div className="absolute top-60 right-30 w-1.5 h-1.5 bg-white/30 dark:bg-black/30 rounded-full animate-3d-sphere"></div>
                  <div className="absolute bottom-40 left-40 w-3 h-3 bg-white/50 dark:bg-black/50 rounded-full animate-3d-rotate"></div>
                  <div className="absolute bottom-20 right-20 w-2.5 h-2.5 bg-white/35 dark:bg-black/35 rounded-full animate-3d-spiral"></div>
                </div>
                
                {/* Dynamic 3D Grid Background */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 500 500">
                  <defs>
                    <pattern id="3dgrid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white dark:text-black animate-3d-float"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#3dgrid)" className="animate-3d-rotate" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white dark:from-gray-950 dark:to-black relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 left-20 w-40 h-40 bg-black/5 dark:bg-white/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-black/3 dark:bg-white/3 rounded-full blur-3xl animate-pulse-slow" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="inline-block px-6 py-3 bg-black/10 dark:bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <span className="text-black dark:text-white font-semibold">What I Specialize In</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 text-black dark:text-white leading-tight">
              Crafting Digital
              <span className="block bg-gradient-to-r from-gray-600 to-gray-400 dark:from-gray-400 dark:to-gray-600 bg-clip-text text-transparent">
                Excellence
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
              I build lightning-fast, SEO-optimized web solutions that rank #1 on Google 
              and convert visitors into loyal customers through exceptional user experiences.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Full Stack Development */}
            <div className="group relative p-8 bg-white/60 dark:bg-black/60 backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-3xl hover:scale-105 transition-all duration-500 animate-fade-in-up hover:shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent dark:from-white/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-black to-gray-800 dark:from-white dark:to-gray-200 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white dark:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black dark:text-white">Full Stack Development</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  End-to-end web solutions using cutting-edge technologies like React, Next.js, Node.js, and TypeScript.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-black/10 dark:bg-white/10 rounded-full text-sm font-medium text-black dark:text-white">React</span>
                  <span className="px-3 py-1 bg-black/10 dark:bg-white/10 rounded-full text-sm font-medium text-black dark:text-white">Next.js</span>
                  <span className="px-3 py-1 bg-black/10 dark:bg-white/10 rounded-full text-sm font-medium text-black dark:text-white">TypeScript</span>
                </div>
              </div>
            </div>

            {/* SEO Optimization */}
            <div className="group relative p-8 bg-white/60 dark:bg-black/60 backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-3xl hover:scale-105 transition-all duration-500 animate-fade-in-up hover:shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black dark:text-white">SEO Performance</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  Technical SEO mastery with Core Web Vitals optimization, structured data, and page speed enhancement.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 rounded-full text-sm font-medium text-green-800 dark:text-green-200">Technical SEO</span>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 rounded-full text-sm font-medium text-green-800 dark:text-green-200">Core Web Vitals</span>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 rounded-full text-sm font-medium text-green-800 dark:text-green-200">Schema</span>
                </div>
              </div>
            </div>

            {/* Performance Analytics */}
            <div className="group relative p-8 bg-white/60 dark:bg-black/60 backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-3xl hover:scale-105 transition-all duration-500 animate-fade-in-up hover:shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black dark:text-white">Data-Driven Insights</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  Advanced analytics implementation with Google Analytics 4, Search Console, and conversion tracking.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 rounded-full text-sm font-medium text-blue-800 dark:text-blue-200">Analytics</span>
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 rounded-full text-sm font-medium text-blue-800 dark:text-blue-200">Tracking</span>
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 rounded-full text-sm font-medium text-blue-800 dark:text-blue-200">Insights</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black dark:bg-white text-white dark:text-black relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 dark:bg-black/5 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/3 dark:bg-black/3 rounded-full blur-3xl animate-pulse-slow" />
        </div>
        
        <div className="relative container mx-auto px-4 text-center z-10">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block px-6 py-3 bg-white/10 dark:bg-black/10 backdrop-blur-sm rounded-full mb-8">
              <span className="text-white dark:text-black font-semibold">Ready to Dominate Online?</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Let's Build Something
              <span className="block bg-gradient-to-r from-gray-400 to-gray-300 dark:from-gray-600 dark:to-gray-700 bg-clip-text text-transparent">
                Extraordinary
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl mb-12 text-gray-300 dark:text-gray-700 leading-relaxed">
              Transform your digital presence with a lightning-fast, SEO-optimized website 
              that ranks #1 on Google and converts visitors into loyal customers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/contact"
                className="group relative bg-white dark:bg-black text-black dark:text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-3xl flex items-center overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white to-gray-100 dark:from-black dark:to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative z-10">Start Your Project Today</span>
                <svg className="relative z-10 ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              
              <div className="flex items-center space-x-4 text-gray-400 dark:text-gray-600">
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                  <span className="text-sm font-medium">Available for new projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

