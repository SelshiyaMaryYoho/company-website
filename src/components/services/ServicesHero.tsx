import { ArrowRight, Code2, Smartphone, Cloud } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceHero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-purple-50 pt-32 pb-20">
     
      <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-blue-200 opacity-30 blur-3xl"></div>

      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-purple-200 opacity-30 blur-3xl"></div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
     
        <div>
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Our Services
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Innovative Software
            <span className="text-blue-600"> Solutions</span>
            <br />
            For Every Business
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            We deliver secure, scalable and user-friendly software solutions,
            including websites, mobile applications and cloud-based systems that
            help businesses grow in the digital world.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/about"
              className="rounded-lg border border-gray-300 px-7 py-3 text-center font-medium text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
            >
              Learn More
            </Link>
          </div>
        </div>

       
        <div className="flex justify-center">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
            <h3 className="mb-8 text-2xl font-bold text-gray-900">
              What We Offer
            </h3>

            <div className="space-y-5">
              <div className="flex items-center gap-4 rounded-xl bg-blue-50 p-5">
                <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                  <Code2 size={28} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    Web Development
                  </h4>

                  <p className="text-sm text-gray-600">
                    Responsive websites & web apps
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl bg-purple-50 p-5">
                <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                  <Smartphone size={28} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    Mobile Apps
                  </h4>

                  <p className="text-sm text-gray-600">
                    Android & iOS applications
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl bg-green-50 p-5">
                <div className="rounded-lg bg-green-100 p-3 text-green-600">
                  <Cloud size={28} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    Cloud Solutions
                  </h4>

                  <p className="text-sm text-gray-600">
                    Secure cloud infrastructure
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-gray-900 p-5 text-white">
              <p className="text-sm text-gray-300">
                Trusted by businesses for innovative and reliable software
                solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;