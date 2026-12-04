import { personalData } from "@/utils/data/personal-data";

const highlights = [
  { label: "DSA & Competitive Coding", value: "400+ LeetCode" },
  { label: "B.Tech IT (2023–2027)", value: "8.25 CGPA" },
  { label: "Open Source Recognition", value: "OSCI 2026" },
  { label: "Published Package", value: "codepi CLI (npm)" },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-50 border-t my-12 lg:my-20 border-[#25213b]"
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
            About Me
          </span>
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto rounded-2xl border border-[#1f223c] bg-[#11152c]/70 p-5 sm:p-8 lg:p-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#16f2b3]/50 to-transparent" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-semibold text-[#16f2b3] text-base sm:text-lg lg:text-xl uppercase tracking-wider">
              Who I am?
            </p>
            <div className="space-y-4 max-w-2xl">
              <p className="text-[#e2e8f0] text-sm sm:text-base lg:text-[1.0625rem] leading-7 sm:leading-8">
                {personalData.description}
              </p>
              {personalData.secondaryDescription && (
                <p className="text-[#cbd5e1] text-sm sm:text-base lg:text-[1.0625rem] leading-7 sm:leading-8">
                  {personalData.secondaryDescription}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-3 sm:gap-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#1f2647] bg-[#0d1224]/90 p-4 hover:border-violet-500 transition-colors flex flex-col justify-center"
              >
                <p className="text-[#16f2b3] font-bold text-base sm:text-lg leading-snug">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-[#cbd5e1] mt-1.5 leading-relaxed">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
