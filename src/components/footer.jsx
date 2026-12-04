import { personalData } from "@/utils/data/personal-data";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="relative border-t bg-[#0d1224] border-[#353951] text-white">
      <div className="mx-auto px-4 sm:px-8 md:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-6 lg:py-8">
        <div className="flex justify-center -z-40">
          <div className="absolute top-0 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-sm text-[#d3d8e8]">
            © {new Date().getFullYear()} Developer Portfolio by{" "}
            <span className="text-[#16f2b3] font-medium">{personalData.name}</span>
          </p>
          <div className="flex items-center gap-5 text-xs sm:text-sm text-[#d3d8e8]">
            <Link to="/#projects" className="hover:text-[#16f2b3] transition-colors">
              Projects
            </Link>
            <Link to="/#skills" className="hover:text-[#16f2b3] transition-colors">
              Skills
            </Link>
            <Link to="/#contact" className="hover:text-[#16f2b3] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
