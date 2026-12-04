import { personalData } from "@/utils/data/personal-data";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";

function HeroSection() {
  const heroSkills = [
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "Java",
    "MongoDB",
    "PostgreSQL",
    "Docker",
    "TypeScript",
  ];

  return (
    <section className="relative flex items-center justify-center py-6 sm:py-10 lg:py-6 lg:min-h-[calc(100svh-5rem)]">
      <img
        src="/hero.svg"
        alt="Hero background"
        width={1572}
        height={795}
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-full min-w-[900px] h-auto -z-10 pointer-events-none select-none"
      />

      <div className="grid grid-cols-1 items-center lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-14 w-full">
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] xl:text-[2.75rem] font-bold leading-snug sm:leading-tight lg:leading-[1.25] text-white md:font-extrabold">
            Hello, <br />
            This is{" "}
            <span className="text-pink-500">{personalData.name}</span>
            {`, I'm an aspiring `}
            <span className="text-[#16f2b3]">{personalData.designation}</span>
            .
          </h1>

          {(personalData.github || personalData.linkedIn || personalData.leetcode) && (
            <div className="my-6 sm:my-7 lg:my-8 flex flex-wrap items-center gap-5">
              {personalData.github && (
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="transition-all text-pink-500 hover:scale-125 duration-300"
                >
                  <BsGithub size={28} />
                </a>
              )}
              {personalData.linkedIn && (
                <a
                  href={personalData.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="transition-all text-pink-500 hover:scale-125 duration-300"
                >
                  <BsLinkedin size={28} />
                </a>
              )}
              {personalData.leetcode && (
                <a
                  href={personalData.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="transition-all text-pink-500 hover:scale-125 duration-300"
                >
                  <SiLeetcode size={28} />
                </a>
              )}
            </div>
          )}

          <div className="mt-1 flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href="#contact"
              className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600"
            >
              <span className="px-5 sm:px-7 py-3 md:py-3.5 bg-[#0d1224] rounded-full border-none text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out md:font-semibold flex items-center gap-1.5 hover:gap-3 cursor-pointer">
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </span>
            </a>

            <a
              className="flex items-center gap-1.5 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 sm:px-7 py-3 md:py-3.5 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
              role="button"
              href={personalData.resume || "#projects"}
              target={personalData.resume ? "_blank" : undefined}
              rel={personalData.resume ? "noopener noreferrer" : undefined}
            >
              <span>{personalData.resume ? "Get Resume" : "View Projects"}</span>
              <MdDownload size={16} />
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] w-full max-w-full overflow-hidden shadow-xl">
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>
          <div className="px-4 sm:px-6 lg:px-7 py-3 sm:py-4">
            <div className="flex flex-row space-x-2">
              <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-400"></div>
              <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-orange-400"></div>
              <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-green-200"></div>
            </div>
          </div>
          <div className="overflow-x-auto border-t-[2px] border-indigo-900 px-4 sm:px-6 lg:px-7 py-4 sm:py-5 lg:py-6">
            <code className="font-mono text-[11px] sm:text-xs md:text-sm xl:text-[0.95rem] leading-6 xl:leading-7 block">
              <div className="blink">
                <span className="mr-2 text-pink-500">const</span>
                <span className="mr-2 text-white">coder</span>
                <span className="mr-2 text-pink-500">=</span>
                <span className="text-gray-400">{"{"}</span>
              </div>
              <div className="ml-3 sm:ml-4 lg:ml-6">
                <span className="mr-2 text-white">name:</span>
                <span className="text-gray-400">{`'`}</span>
                <span className="text-amber-300">Pravin S</span>
                <span className="text-gray-400">{`',`}</span>
              </div>
              <div className="ml-3 sm:ml-4 lg:ml-6 break-words">
                <span className="text-white">skills:</span>
                <span className="text-gray-400">{` ['`}</span>
                {heroSkills.map((skill, idx) => (
                  <span key={skill}>
                    <span className="text-amber-300">{skill}</span>
                    {idx < heroSkills.length - 1 && (
                      <span className="text-gray-400">{"', '"}</span>
                    )}
                  </span>
                ))}
                <span className="text-gray-400">{"'],"}</span>
              </div>
              <div className="ml-3 sm:ml-4 lg:ml-6">
                <span className="mr-2 text-white">quickLearner:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div className="ml-3 sm:ml-4 lg:ml-6">
                <span className="mr-2 text-white">problemSolver:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div className="ml-3 sm:ml-4 lg:ml-6">
                <span className="mr-2 text-white">openSource:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div className="ml-3 sm:ml-4 lg:ml-6">
                <span className="mr-2 text-green-400">hireable:</span>
                <span className="text-orange-400">function</span>
                <span className="text-gray-400">{"() {"}</span>
              </div>
              <div className="ml-5 sm:ml-7 lg:ml-10">
                <span className="mr-2 text-orange-400">return</span>
                <span className="text-gray-400">{"("}</span>
              </div>
              <div className="ml-7 sm:ml-10 lg:ml-14">
                <span className="text-cyan-400">this.</span>
                <span className="mr-2 text-white">quickLearner</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div className="ml-7 sm:ml-10 lg:ml-14">
                <span className="text-cyan-400">this.</span>
                <span className="mr-2 text-white">problemSolver</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div className="ml-7 sm:ml-10 lg:ml-14">
                <span className="text-cyan-400">this.</span>
                <span className="mr-2 text-white">skills.length</span>
                <span className="mr-2 text-amber-300">&gt;=</span>
                <span className="text-orange-400">5</span>
              </div>
              <div className="ml-5 sm:ml-7 lg:ml-10">
                <span className="text-gray-400">{");"}</span>
              </div>
              <div className="ml-3 sm:ml-4 lg:ml-6">
                <span className="text-gray-400">{"};"}</span>
              </div>
              <div>
                <span className="text-gray-400">{"};"}</span>
              </div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
