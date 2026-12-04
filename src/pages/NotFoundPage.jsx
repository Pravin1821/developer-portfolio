import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <h1 className="text-5xl sm:text-6xl font-bold text-[#16f2b3]">404</h1>
      <p className="mt-4 text-lg text-white">Page Not Found</p>
      <p className="mt-2 text-sm sm:text-base text-[#d3d8e8]">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link
        className="mt-6 flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 md:px-8 py-3 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
        role="button"
        to="/"
      >
        Go to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
