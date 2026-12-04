import { skillCategories, skillsData } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";
import Marquee from "react-fast-marquee";

function Skills() {
  return (
    <section
      id="skills"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-1/2 -translate-x-1/2 filter blur-3xl opacity-20 pointer-events-none"></div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Skills
          </span>
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="w-full my-8 sm:my-12">
        <Marquee
          gradient={false}
          speed={80}
          pauseOnHover={true}
          pauseOnClick={true}
          delay={0}
          play={true}
          direction="left"
        >
          {skillsData.map((skill, id) => {
            const icon = skillsImage(skill);
            const iconSrc = typeof icon === "string" ? icon : icon?.src;

            return (
              <div
                className="w-32 sm:w-36 min-w-fit h-fit flex flex-col items-center justify-center transition-all duration-500 m-2 sm:m-4 rounded-lg group relative hover:scale-[1.08] cursor-pointer"
                key={id}
              >
                <div className="h-full w-full rounded-lg border border-[#1f223c] bg-[#11152c] shadow-none group-hover:border-violet-500 transition-all duration-500">
                  <div className="flex -translate-y-[1px] justify-center">
                    <div className="w-3/4">
                      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-3 p-4 sm:p-6">
                    <div className="h-8 sm:h-10 flex items-center justify-center">
                      {iconSrc ? (
                        <img
                          src={iconSrc}
                          alt={skill}
                          width={40}
                          height={40}
                          className="h-8 sm:h-10 w-auto rounded-lg"
                        />
                      ) : (
                        <span className="text-[#16f2b3] font-bold text-lg">
                          {skill.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <p className="text-white text-xs sm:text-base whitespace-nowrap">
                      {skill}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Marquee>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="rounded-lg border border-[#1f223c] bg-[#11152c]/80 p-4 hover:border-[#464c6a] transition-colors"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#16f2b3] mb-3">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="text-xs text-[#d3d8e8] bg-[#0d1224] border border-[#25213b] px-2.5 py-1 rounded-md"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
