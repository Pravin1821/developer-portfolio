import ProjectCard from "@/components/homepage/projects/project-card";
import { projectsData } from "@/utils/data/projects-data";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

function ProjectsPage() {
  return (
    <div className="py-8 lg:py-12">
      <div className="flex items-center justify-between mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-[#16f2b3] hover:text-pink-500 transition-colors"
        >
          <FaArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="flex justify-center my-5 lg:py-6">
        <div className="flex items-center">
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl sm:text-2xl rounded-md">
            All Projects
          </span>
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
        {projectsData.map((project, i) => (
          <ProjectCard project={project} key={project.id ?? i} />
        ))}
      </div>
    </div>
  );
}

export default ProjectsPage;
