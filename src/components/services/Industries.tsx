import {
  GraduationCap,
  ShoppingCart,
  HeartPulse,
  Landmark,
  Truck,
  Factory,
  Building2,
  Hotel,
} from "lucide-react";

const Industries = () => {
  const industries = [
    {
      title: "Education",
      description: "Learning platforms, student portals and online education solutions.",
      icon: <GraduationCap size={34} />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "E-Commerce",
      description: "Online stores, payment integration and shopping platforms.",
      icon: <ShoppingCart size={34} />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Healthcare",
      description: "Hospital management systems and healthcare applications.",
      icon: <HeartPulse size={34} />,
      color: "bg-red-100 text-red-600",
    },
    {
      title: "Finance",
      description: "Secure banking, accounting and financial management software.",
      icon: <Landmark size={34} />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Logistics",
      description: "Fleet management, shipment tracking and warehouse solutions.",
      icon: <Truck size={34} />,
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      title: "Manufacturing",
      description: "Production management and industrial automation software.",
      icon: <Factory size={34} />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Corporate",
      description: "HR, CRM and enterprise business management solutions.",
      icon: <Building2 size={34} />,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Hospitality",
      description: "Hotel booking, restaurant management and customer service systems.",
      icon: <Hotel size={34} />,
      color: "bg-pink-100 text-pink-600",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
      
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Industries We Serve
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Software Solutions Across Industries
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            We build customized software solutions for businesses across
            different industries, helping them improve efficiency and accelerate
            digital transformation.
          </p>
        </div>

       
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="rounded-3xl border border-gray-100 bg-gray-50 p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div
                className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${industry.color.split(" ")[0]} ${industry.color.split(" ")[1]}`}
              >
                {industry.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {industry.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;