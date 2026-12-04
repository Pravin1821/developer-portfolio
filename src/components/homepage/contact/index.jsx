import { personalData } from "@/utils/data/personal-data";
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import { SiLeetcode } from "react-icons/si";
import ContactForm from "./contact-form";

function ContactSection() {
  const socials = [
    {
      label: "GitHub",
      href: personalData.github,
      icon: IoLogoGithub,
    },
    {
      label: "LinkedIn",
      href: personalData.linkedIn,
      icon: BiLogoLinkedin,
    },
    {
      label: "LeetCode",
      href: personalData.leetcode,
      icon: SiLeetcode,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="contact"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b] text-white"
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
            Contact Me
          </span>
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#1f223c] bg-[#11152c]/70 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-pink-500/40 to-transparent" />

          <div>
            <p className="font-semibold mb-2 text-[#16f2b3] text-lg sm:text-xl uppercase tracking-wider">
              Let&apos;s Connect
            </p>
            <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed mb-6">
              Reach out directly via email or phone, or explore my code and
              problem-solving profiles below.
            </p>

            <div className="flex flex-col gap-3.5">
              <a
                href={`mailto:${personalData.email}`}
                className="group flex items-center gap-3.5 rounded-xl border border-[#1f2647] bg-[#0d1224]/90 p-3.5 hover:border-[#16f2b3]/60 transition-colors"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1a1443] text-[#16f2b3] group-hover:bg-[#16f2b3] group-hover:text-[#0d1224] transition-colors shrink-0">
                  <MdAlternateEmail size={20} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#94a3b8]">
                    Email
                  </p>
                  <p className="text-xs sm:text-sm text-white font-medium break-all sm:break-normal group-hover:text-[#16f2b3] transition-colors">
                    {personalData.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${personalData.phone.replace(/\s+/g, "")}`}
                className="group flex items-center gap-3.5 rounded-xl border border-[#1f2647] bg-[#0d1224]/90 p-3.5 hover:border-[#16f2b3]/60 transition-colors"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1a1443] text-[#16f2b3] group-hover:bg-[#16f2b3] group-hover:text-[#0d1224] transition-colors shrink-0">
                  <IoMdCall size={20} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#94a3b8]">
                    Phone
                  </p>
                  <p className="text-xs sm:text-sm text-white font-medium group-hover:text-[#16f2b3] transition-colors">
                    {personalData.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-xl border border-[#1f2647] bg-[#0d1224]/90 p-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1a1443] text-[#16f2b3] shrink-0">
                  <CiLocationOn size={22} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#94a3b8]">
                    Location
                  </p>
                  <p className="text-xs sm:text-sm text-white font-medium">
                    {personalData.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {socials.length > 0 && (
            <div className="pt-4 border-t border-[#1f2647]">
              <p className="text-xs uppercase tracking-wider text-[#94a3b8] mb-3">
                Profiles
              </p>
              <div className="grid grid-cols-3 gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    href={href}
                    aria-label={`${label} profile`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#252b48] bg-[#0d1224] px-2 sm:px-3 py-2 text-[11px] sm:text-xs xl:text-sm text-[#e2e8f0] hover:border-[#16f2b3] hover:text-[#16f2b3] transition-colors whitespace-nowrap"
                  >
                    <Icon size={15} className="shrink-0" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
