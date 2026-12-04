import { BsGithub } from "react-icons/bs";
import { FaExternalLinkAlt } from "react-icons/fa";

function ProjectCard({ project }) {
  const isBlank = !project?.name;

  if (isBlank) {
    return (
      <div
        aria-label="Upcoming project slot"
        className="border border-dashed border-[#26304a] bg-[#131730]/60 rounded-lg flex flex-col items-center justify-center min-h-[340px] sm:min-h-[380px] p-6 text-center transition-colors hover:border-[#3c486b]"
      >
        <div className="w-12 h-12 rounded-full border border-[#26304a] bg-[#0d1224] flex items-center justify-center text-[#64748b] mb-3">
          <BsGithub size={22} />
        </div>
        <p className="text-sm font-medium text-[#94a3b8]">Project Coming Soon</p>
        <p className="text-xs text-[#64748b] mt-1">GitHub project slot</p>
      </div>
    );
  }

  const coverImage = project?.cover_image || "/projects/default-project.svg";

  return (
    <div className="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group flex flex-col h-full overflow-hidden">
      <div className="h-44 sm:h-48 lg:h-52 w-full overflow-hidden rounded-t-lg bg-[#0d1224]">
        <img
          src={coverImage}
          height={450}
          width={800}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          alt={project.name}
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex justify-between items-center gap-2 text-[#16f2b3] text-xs sm:text-sm">
            <span className="font-medium tracking-wide uppercase">
              {project.category || "Project"}
            </span>
            <div className="flex items-center gap-3 shrink-0">
              {project.code && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={project.code}
                  aria-label={`${project.name} GitHub repository`}
                  className="text-[#d3d8e8] hover:text-[#16f2b3] transition-colors flex items-center gap-1 text-xs sm:text-sm"
                >
                  <BsGithub size={16} />
                  <span>Code</span>
                </a>
              )}
              {project.demo && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={project.demo}
                  aria-label={`${project.name} live link`}
                  className="text-[#d3d8e8] hover:text-pink-400 transition-colors flex items-center gap-1 text-xs sm:text-sm"
                >
                  <FaExternalLinkAlt size={13} />
                  <span>{project.demoLabel || "Live"}</span>
                </a>
              )}
            </div>
          </div>

          <h3 className="my-2.5 lg:my-3 text-lg sm:text-xl font-semibold text-white group-hover:text-violet-400 transition-colors">
            {project.code ? (
              <a target="_blank" rel="noopener noreferrer" href={project.code}>
                {project.name}
              </a>
            ) : (
              project.name
            )}
          </h3>

          <p className="text-sm text-[#d3d8e8] leading-relaxed line-clamp-4">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#252b48]">
          {project.tools?.map((tool, index) => (
            <span
              key={index}
              className="text-xs text-[#16f2b3] bg-[#0d1224] border border-[#25213b] px-2.5 py-1 rounded-full"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
