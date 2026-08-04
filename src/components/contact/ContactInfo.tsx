import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

const ContactInfo = () => {
  const info = [
    {
      icon: <Phone size={28} />,
      title: "Phone",
      value: "+91 98765 43210",
    },
    {
      icon: <Mail size={28} />,
      title: "Email",
      value: "info@yourcompany.com",
    },
    {
      icon: <MapPin size={28} />,
      title: "Address",
      value: "Bengaluru, Karnataka, India",
    },
    {
      icon: <Clock size={28} />,
      title: "Working Hours",
      value: "Mon - Fri | 9:00 AM - 6:00 PM",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold">
            Get In Touch
          </h2>

          <p className="mt-4 text-gray-600">
            We're here to answer your questions and discuss your project.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {info.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-gray-50 p-8 text-center shadow-sm transition hover:shadow-xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                {item.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.value}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ContactInfo;