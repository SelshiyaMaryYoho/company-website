import {
  CheckCircle,
  Briefcase,
  Users,
  Award,
  Globe,
} from "lucide-react";

const CompanyStory = () => {
  const features = [
    "Experienced Software Developers",
    "Modern Technology Solutions",
    "Customer-Centric Approach",
    "Reliable Support & Maintenance",
  ];

  const stats = [
    {
      icon: <Briefcase size={28} />,
      number: "50+",
      title: "Projects Completed",
    },
    {
      icon: <Users size={28} />,
      number: "30+",
      title: "Happy Clients",
    },
    {
      icon: <Award size={28} />,
      number: "5+",
      title: "Years Experience",
    },
    {
      icon: <Globe size={28} />,
      number: "10+",
      title: "Countries Served",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">


          <div>

            <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Building Digital Solutions
              <span className="text-blue-600"> For Modern Businesses</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              We are a passionate software development company dedicated to
              delivering high-quality web applications, mobile applications,
              and enterprise software solutions. Our goal is to help businesses
              achieve digital transformation through innovative technology.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Our experienced team focuses on creating scalable, secure and
              user-friendly solutions that improve productivity and business
              growth.
            </p>

            <div className="mt-8 space-y-4">

              {features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-3"
                >

                  <CheckCircle
                    className="text-blue-600"
                    size={22}
                  />

                  <span className="text-gray-700">
                    {feature}
                  </span>

                </div>

              ))}

            </div>

          </div>


          <div className="grid grid-cols-2 gap-6">

            {stats.map((item) => (

              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-bold text-gray-900">
                  {item.number}
                </h3>

                <p className="mt-2 text-gray-600">
                  {item.title}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default CompanyStory;