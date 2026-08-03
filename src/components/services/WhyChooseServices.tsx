import {
  Users,
  Clock3,
  ShieldCheck,
  Headset,
  Lightbulb,
  TrendingUp,
} from "lucide-react";

const WhyChooseServices = () => {
  const features = [
    {
      icon: <Users size={32} />,
      title: "Experienced Team",
      description:
        "Our skilled developers build reliable and scalable software solutions using modern technologies.",
      bg: "bg-blue-100",
      color: "text-blue-600",
    },
    {
      icon: <Clock3 size={32} />,
      title: "On-Time Delivery",
      description:
        "We follow an efficient development process to complete projects within the agreed timeline.",
      bg: "bg-green-100",
      color: "text-green-600",
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Secure Solutions",
      description:
        "Security is our priority. We develop applications with industry-standard security practices.",
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
    {
      icon: <Headset size={32} />,
      title: "Dedicated Support",
      description:
        "Our support team is always available to assist with maintenance and technical issues.",
      bg: "bg-orange-100",
      color: "text-orange-600",
    },
    {
      icon: <Lightbulb size={32} />,
      title: "Innovative Approach",
      description:
        "We use the latest technologies and creative ideas to build future-ready digital products.",
      bg: "bg-yellow-100",
      color: "text-yellow-600",
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Scalable Development",
      description:
        "Our solutions are designed to grow with your business and support future expansion.",
      bg: "bg-pink-100",
      color: "text-pink-600",
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
   
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Why Businesses Choose Our Services
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            We combine innovation, quality and customer satisfaction to deliver
            software solutions that help businesses achieve their goals.
          </p>
        </div>

      
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${feature.bg} ${feature.color}`}
              >
                {feature.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

       
        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl bg-blue-600 p-8 text-center text-white md:grid-cols-4">
          <div>
            <h3 className="text-3xl font-bold">50+</h3>
            <p className="mt-2 text-blue-100">Projects</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">30+</h3>
            <p className="mt-2 text-blue-100">Clients</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">5+</h3>
            <p className="mt-2 text-blue-100">Years</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">24/7</h3>
            <p className="mt-2 text-blue-100">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseServices;