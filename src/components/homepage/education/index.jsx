import lottieFile from "@/assets/lottie/study.json";
import AnimationLottie from "@/components/helper/animation-lottie";
import GlowCard from "@/components/helper/glow-card";
import { achievements, educations } from "@/utils/data/educations";
import { BsAward, BsPersonWorkspace } from "react-icons/bs";

function Education() {
  return (
    <section
      id="education"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      <img
        src="/section.svg"
        alt="Section background"
        width={1572}
        height={795}
        className="absolute top-0 left-0 w-full h-auto -z-10 pointer-events-none"
      />
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Education
          </span>
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="flex justify-center items-center">
            <div className="w-full max-w-xs sm:max-w-sm lg:max-w-md">
              <AnimationLottie animationPath={lottieFile} />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {educations.map((education) => (
              <GlowCard key={education.id} identifier={`education-${education.id}`}>
                <div className="p-3 sm:p-4 relative text-white overflow-hidden">
                  <img
                    src="/blur-23.svg"
                    alt="Card glow"
                    width={1080}
                    height={200}
                    className="absolute bottom-0 left-0 w-full opacity-80 pointer-events-none"
                  />
                  <div className="flex justify-center">
                    <p className="text-xs sm:text-sm text-[#16f2b3]">
                      {education.duration}
                    </p>
                  </div>
                  <div className="flex items-center gap-x-4 sm:gap-x-6 px-2 sm:px-3 py-4">
                    <div className="text-violet-500 transition-all duration-300 hover:scale-125 shrink-0">
                      <BsPersonWorkspace size={34} />
                    </div>
                    <div>
                      <p className="text-sm sm:text-lg lg:text-xl mb-1.5 font-medium uppercase">
                        {education.title}
                      </p>
                      <p className="text-xs sm:text-sm lg:text-base text-[#d3d8e8]">
                        {education.institution}
                      </p>
                    </div>
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 lg:mt-12">
        <p className="text-center text-sm uppercase tracking-widest text-[#16f2b3] font-semibold mb-6">
          Achievements &amp; Certifications
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-[#1f223c] bg-[#11152c] p-4 sm:p-5 hover:border-violet-500 transition-colors flex items-start gap-3"
            >
              <BsAward className="text-pink-500 shrink-0 mt-0.5" size={22} />
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#d3d8e8] mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
