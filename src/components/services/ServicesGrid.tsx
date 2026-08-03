import {
  Code2,
  Smartphone,
  Palette,
  Cloud,
  ShieldCheck,
  MonitorSmartphone,
  Database,
  Workflow,
  ArrowRight,
} from "lucide-react";

const ServicesGrid = () => {
  const services = [
    {
      title: "Web Development",
      description:
        "Responsive and high-performance websites built with modern technologies.",
      icon: <Code2 size={34} />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Mobile App Development",
      description:
        "Android and iOS applications with smooth performance and intuitive user experience.",
      icon: <Smartphone size={34} />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "UI / UX Design",
      description:
        "Beautiful, modern and user-friendly interface designs for web and mobile.",
      icon: <Palette size={34} />,
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Cloud Solutions",
      description:
        "Secure cloud deployment and scalable infrastructure for your business.",
      icon: <Cloud size={34} />,
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      title: "Software Testing",
      description:
        "Manual and automated testing to deliver reliable and bug-free software.",
      icon: <ShieldCheck size={34} />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Custom Software",
      description:
        "Tailor-made software solutions designed specifically for your business needs.",
      icon: <MonitorSmartphone size={34} />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Database Management",
      description:
        "Secure, optimized and scalable database design and maintenance services.",
      icon: <Database size={34} />,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "IT Consulting",
      description:
        "Helping businesses choose the right technologies for digital transformation.",
      icon: <Workflow size={34} />,
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Our Expertise
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Software Services We Provide
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            We deliver complete software solutions from planning and design to
            development, deployment, and ongoing support.
          </p>
        </div>

      
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${service.color}`}
              >
                {service.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {service.description}
              </p>

              <button className="mt-6 flex items-center gap-2 font-medium text-blue-600 transition group-hover:gap-3">
                Learn More
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;