import { Link } from "react-router-dom";
import { Home, ArrowLeft, Mail, SearchX } from "lucide-react";

const NotFound = () => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 via-white to-purple-50 px-6">
      <div className="max-w-2xl text-center">
       
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <SearchX size={50} />
        </div>

       
        <h1 className="mt-8 text-7xl font-extrabold text-blue-600">
          404
        </h1>

      
        <h2 className="mt-4 text-3xl font-bold text-gray-900">
          Page Not Found
        </h2>

       
        <p className="mt-4 text-lg leading-8 text-gray-600">
          Sorry, the page you're looking for doesn't exist, has been moved,
          or the URL may be incorrect.
        </p>

     
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Home size={20} />
            Go Home
          </Link>

          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-8 py-3 font-semibold text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            <Mail size={20} />
            Contact Us
          </Link>
        </div>

        
        <div className="mt-14 rounded-2xl bg-white p-6 shadow-md">
          <h3 className="mb-4 text-xl font-semibold text-gray-900">
            Popular Pages
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="rounded-full bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-100 hover:text-blue-600"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="rounded-full bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-100 hover:text-blue-600"
            >
              About
            </Link>

            <Link
              to="/services"
              className="rounded-full bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-100 hover:text-blue-600"
            >
              Services
            </Link>

            <Link
              to="/projects"
              className="rounded-full bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-100 hover:text-blue-600"
            >
              Projects
            </Link>
          </div>
        </div>

      
        <button
          onClick={() => window.history.back()}
          className="mx-auto mt-8 flex items-center gap-2 text-blue-600 transition hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>
      </div>
    </section>
  );
};

export default NotFound;