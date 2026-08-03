import {
  Lightbulb,
  Award,
  Handshake,
  Rocket,
} from "lucide-react";

const CoreValues = () => {
  const values = [
    {
      title: "Innovation",
      description:
        "We embrace new ideas and modern technologies to create smart and future-ready digital solutions.",
      icon: <Lightbulb size={32} />,
      bg: "bg-yellow-100",
      color: "text-yellow-600",
    },
    {
      title: "Quality",
      description:
        "Every project is built with clean code, high standards, and careful testing for reliable performance.",
      icon: <Award size={32} />,
      bg: "bg-blue-100",
      color: "text-blue-600",
    },
    {
      title: "Integrity",
      description:
        "We believe in honesty, transparency, and building long-term relationships with our clients.",
      icon: <Handshake size={32} />,
      bg: "bg-green-100",
      color: "text-green-600",
    },
    {
      title: "Customer Success",
      description:
        "Our success comes from helping our clients achieve their business goals through technology.",
      icon: <Rocket size={32} />,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
  
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Core Values
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Values That Drive Our Success
          </h2>

          <p className="mt-4 text-gray-600 leading-7">
            Our values shape every decision we make and every solution we
            deliver. They define who we are and how we work with our clients.
          </p>
        </div>

       
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-3xl border border-gray-100 bg-gray-50 p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${value.bg} ${value.color}`}
              >
                {value.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {value.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;