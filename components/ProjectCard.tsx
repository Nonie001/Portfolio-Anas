import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  category?: string;
  status?: 'completed' | 'in-progress' | 'planned';
  featured?: boolean;
}

const ProjectCard = ({ 
  title, 
  description, 
  image, 
  technologies, 
  githubUrl, 
  liveUrl, 
  status = 'completed',
  featured = false 
}: ProjectCardProps) => {
  return (
    <div className={`group relative bg-white border-2 border-black rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover-lift animate-scale-in ${
      featured ? 'border-black shadow-lg' : ''
    }`}>
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 right-4 z-10">
          <span className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full">
            Featured
          </span>
        </div>
      )}

      {/* Status Badge */}
      <div className="absolute top-4 left-4 z-10 animate-fade-in">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full border transition-all duration-300 hover-scale ${
          status === 'completed' 
            ? 'bg-white border-black text-black'
            : status === 'in-progress'
            ? 'bg-gray-100 border-black text-black'
            : 'bg-gray-50 border-gray-400 text-gray-600'
        }`}>
          {status === 'completed' ? 'Completed' : status === 'in-progress' ? 'In Progress' : 'Planned'}
        </span>
      </div>

      {/* Project Image/Icon */}
      <div className="relative h-48 w-full bg-gray-100 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all duration-300" />
        <Image
          src={image}
          alt={`${title} project preview`}
          width={80}
          height={80}
          className="group-hover:scale-110 transition-transform duration-300 drop-shadow-lg"
        />
      </div>

      {/* Project Content */}
      <div className="p-6 animate-fade-in-up">
        <h3 className="text-xl font-bold text-black mb-3 group-hover:text-gray-800 transition-all duration-300">
          {title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed text-sm min-h-[3rem]">
          {description}
        </p>

        {/* Technologies Stack */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-black mb-2">
            Tech Stack:
          </h4>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs font-semibold bg-gray-100 border border-gray-300 text-black rounded-full hover-scale transition-all duration-200 cursor-default"
                title={`Built with ${tech}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 animate-fade-in-up">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 text-sm font-medium bg-white border border-black text-black rounded-lg hover:bg-black hover:text-white transition-all duration-200 hover-lift"
              title="View source code on GitHub"
            >
              <svg className="w-4 h-4 mr-2 group-hover:scale-105 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              View Code
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 text-sm font-medium bg-black text-white rounded-lg hover:bg-gray-800 transition-all duration-200 hover-lift"
              title="View live demo"
            >
              <svg className="w-4 h-4 mr-2 group-hover:scale-105 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
              Live Demo
            </a>
          )}
          {!githubUrl && !liveUrl && (
            <span className="flex items-center px-4 py-2 text-sm font-medium bg-gray-100 border border-gray-300 text-gray-500 rounded-lg cursor-not-allowed">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
              Private Project
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
