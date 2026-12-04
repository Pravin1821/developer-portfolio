import { isValidEmail } from "@/utils/check-email";
import axios from "axios";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    message: "",
  });

  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError((prev) => ({ ...prev, required: false }));
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.email || !userInput.message || !userInput.name) {
      setError((prev) => ({ ...prev, required: true }));
      return;
    }
    if (error.email) {
      return;
    }
    setError((prev) => ({ ...prev, required: false }));

    try {
      setIsLoading(true);
      const apiBase = import.meta.env.VITE_API_URL || "";
      await axios.post(`${apiBase}/api/contact`, userInput);

      toast.success("Message sent successfully!");
      setUserInput({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to send message.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#1f223c] bg-[#11152c]/80 p-5 sm:p-7 lg:p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#16f2b3]/50 to-transparent" />

      <p className="font-semibold mb-2 text-[#16f2b3] text-lg sm:text-xl uppercase tracking-wider">
        Send a Message
      </p>
      <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed mb-6">
        {
          "If you have any questions, project ideas, or job opportunities that align with my skills, feel free to drop a message."
        }
      </p>

      <form onSubmit={handleSendMail} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-xs sm:text-sm font-medium text-[#e2e8f0]"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            className="bg-[#0d1224] w-full border rounded-lg border-[#252b48] focus:border-[#16f2b3] ring-0 outline-0 transition-colors duration-300 px-3.5 py-2.5 text-sm sm:text-base text-white placeholder:text-[#64748b]"
            type="text"
            maxLength="100"
            placeholder="Your full name"
            required
            onChange={(e) =>
              setUserInput({ ...userInput, name: e.target.value })
            }
            onBlur={checkRequired}
            value={userInput.name}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-xs sm:text-sm font-medium text-[#e2e8f0]"
          >
            Your Email
          </label>
          <input
            id="contact-email"
            className="bg-[#0d1224] w-full border rounded-lg border-[#252b48] focus:border-[#16f2b3] ring-0 outline-0 transition-colors duration-300 px-3.5 py-2.5 text-sm sm:text-base text-white placeholder:text-[#64748b]"
            type="email"
            maxLength="100"
            placeholder="you@example.com"
            required
            value={userInput.email}
            onChange={(e) =>
              setUserInput({ ...userInput, email: e.target.value })
            }
            onBlur={() => {
              checkRequired();
              setError((prev) => ({
                ...prev,
                email: !isValidEmail(userInput.email),
              }));
            }}
          />
          {error.email && (
            <p className="text-xs sm:text-sm text-red-400">
              Please provide a valid email address!
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="contact-message"
              className="text-xs sm:text-sm font-medium text-[#e2e8f0]"
            >
              Your Message
            </label>
            <span className="text-[11px] text-[#64748b]">
              {userInput.message.length}/500
            </span>
          </div>
          <textarea
            id="contact-message"
            className="bg-[#0d1224] w-full border rounded-lg border-[#252b48] focus:border-[#16f2b3] ring-0 outline-0 transition-colors duration-300 px-3.5 py-2.5 text-sm sm:text-base text-white placeholder:text-[#64748b] resize-y min-h-[110px]"
            maxLength="500"
            name="message"
            placeholder="Write your message here..."
            required
            onChange={(e) =>
              setUserInput({ ...userInput, message: e.target.value })
            }
            onBlur={checkRequired}
            rows="4"
            value={userInput.message}
          />
        </div>

        <div className="flex flex-col items-stretch sm:items-center gap-3 pt-2">
          {error.required && (
            <p className="text-xs sm:text-sm text-red-400 text-center">
              All fields are required!
            </p>
          )}
          <button
            type="submit"
            className="w-full sm:w-auto flex items-center justify-center gap-2 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 md:px-10 py-3 text-center text-xs md:text-sm font-semibold uppercase tracking-wider text-white transition-all duration-200 ease-out cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-violet-950/40"
            disabled={isLoading}
          >
            {isLoading ? (
              <span>Sending Message...</span>
            ) : (
              <>
                <span>Send Message</span>
                <TbMailForward size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
