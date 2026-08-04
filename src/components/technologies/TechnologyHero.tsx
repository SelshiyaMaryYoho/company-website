import { Cpu, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const TechnologyHero = () => {
  return (
    <section className="bg-linear-to-br from-blue-50 via-white to-purple-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              OUR TECHNOLOGIES
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-gray-900">
              Modern Technologies
              <span className="text-blue-600">
                {" "}For Modern Solutions
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              We build reliable, scalable and secure applications using
              the latest web, mobile and cloud technologies.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Start Your Project
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="rounded-3xl bg-white p-10 shadow-xl">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <Cpu size={40} />
            </div>

            <h3 className="mt-6 text-center text-2xl font-bold">
              Latest Technology Stack
            </h3>

            <p className="mt-4 text-center text-gray-600">
              Frontend • Backend • Mobile • Cloud • Database
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default TechnologyHero;