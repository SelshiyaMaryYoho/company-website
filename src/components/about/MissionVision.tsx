import { Target, Eye, ArrowRight } from "lucide-react";

const MissionVision = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
       
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Mission & Vision
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Our Purpose & Future Goals
          </h2>

          <p className="mt-4 text-gray-600 leading-7">
            We are committed to delivering innovative software solutions that
            empower businesses, improve productivity, and create long-term
            digital success.
          </p>
        </div>

       
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
         
          <div className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <Target size={30} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
              Our Mission
            </h3>

            <p className="mt-4 leading-8 text-gray-600">
              Our mission is to develop reliable, secure, and scalable software
              solutions that help businesses grow. We focus on innovation,
              quality, and customer satisfaction in every project we deliver.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-2 text-gray-700">
                <ArrowRight className="text-blue-600" size={18} />
                Deliver high-quality software
              </li>

              <li className="flex items-center gap-2 text-gray-700">
                <ArrowRight className="text-blue-600" size={18} />
                Build long-term client relationships
              </li>

              <li className="flex items-center gap-2 text-gray-700">
                <ArrowRight className="text-blue-600" size={18} />
                Adopt modern technologies
              </li>
            </ul>
          </div>

         
          <div className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
              <Eye size={30} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
              Our Vision
            </h3>

            <p className="mt-4 leading-8 text-gray-600">
              Our vision is to become a trusted global technology partner,
              delivering innovative digital solutions that transform businesses
              and improve people's everyday lives.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-2 text-gray-700">
                <ArrowRight className="text-purple-600" size={18} />
                Become a global software partner
              </li>

              <li className="flex items-center gap-2 text-gray-700">
                <ArrowRight className="text-purple-600" size={18} />
                Drive digital transformation
              </li>

              <li className="flex items-center gap-2 text-gray-700">
                <ArrowRight className="text-purple-600" size={18} />
                Deliver innovative solutions
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;