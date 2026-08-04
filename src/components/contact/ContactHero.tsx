import { Mail, Phone } from "lucide-react";

const ContactHero = () => {
  return (
    <section className="bg-linear-to-br from-blue-600 to-purple-600 py-24 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center">

        <h1 className="text-5xl font-bold">
          Let's Build Something Great Together
        </h1>

        <p className="mt-6 text-lg text-blue-100">
          We'd love to hear about your project. Get in touch with our team today.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          <div className="flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3">
            <Phone size={20} />
            +91 98765 43210
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3">
            <Mail size={20} />
            info@yourcompany.com
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactHero;