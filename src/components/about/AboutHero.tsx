import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-purple-50 pt-32 pb-20">
      
      <div className="absolute top-0 -left-16 h-72 w-72 rounded-full bg-blue-200 opacity-40 blur-3xl"></div>

      <div className="absolute bottom-0 -right-16 h-72 w-72 rounded-full bg-purple-200 opacity-40 blur-3xl"></div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        
        <div>
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            ABOUT OUR COMPANY
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Empowering Businesses
            <br />
            Through
            <span className="text-blue-600"> Technology</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            We are passionate about creating innovative software solutions that
            help businesses grow. From websites to enterprise applications, we
            transform ideas into digital success.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/services"
              className="rounded-lg border border-gray-300 px-7 py-3 font-medium text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
            >
              Our Services
            </Link>
          </div>
        </div>

        
        <div className="flex justify-center">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
            <h3 className="mb-6 text-2xl font-bold text-gray-900">
              Why Businesses Trust Us
            </h3>

            <div className="space-y-5">
              <div className="rounded-xl bg-blue-50 p-5">
                <h4 className="font-semibold text-blue-700">
                  ✔ Experienced Team
                </h4>
                <p className="mt-2 text-sm text-gray-600">
                  Skilled developers delivering modern software solutions.
                </p>
              </div>

              <div className="rounded-xl bg-purple-50 p-5">
                <h4 className="font-semibold text-purple-700">
                  ✔ Customer First
                </h4>
                <p className="mt-2 text-sm text-gray-600">
                  We focus on understanding business needs before building.
                </p>
              </div>

              <div className="rounded-xl bg-green-50 p-5">
                <h4 className="font-semibold text-green-700">
                  ✔ Quality Delivery
                </h4>
                <p className="mt-2 text-sm text-gray-600">
                  Reliable, scalable and secure software with modern technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;