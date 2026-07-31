import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Services",
      path: "/services",
    },
    {
      name: "Technologies",
      path: "/technologies",
    },
    {
      name: "Projects",
      path: "/projects",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

  const services = [
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "Cloud Solutions",
    "Software Testing",
  ];

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className=" max-w-7xl mx-auto px-6 py-14 " >
        <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 " >
          <div>
           
            <div className=" flex items-center gap-3 mb-5 " >
              <div className=" w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold  " >
                S
              </div>

              <div>
                <h2 className="  text-2xl font-bold text-white " >
                  SoftTech
                </h2>

                <p className=" text-sm text-gray-400 " >
                  Software Solutions
                </p>
              </div>
            </div>

            <p className=" leading-7  text-gray-400" >
              We build modern digital solutions that help businesses grow with
              innovative technology.
            </p>

            <div className=" flex gap-4 mt-6 " >
              <a href="#" className=" w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition  "  >
                <FaFacebookF />
              </a>

             <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-black hover:text-white transition">
                <FaXTwitter />
              </a>

            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 hover:text-white transition">
                <FaLinkedinIn />
              </a>

             <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition">
                <FaInstagram />
              </a>
            </div>
          </div>

          <div>
           <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className="
                        hover:text-blue-500
                        transition
                      "
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Services
            </h3>

            <ul className="space-y-3">
              {services.map((item) => (
                <li
                  key={item}
                  className="
                      hover:text-blue-500
                      transition
                      cursor-pointer
                    "
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
           <h3 className="text-xl font-semibold text-white mb-5">Contact Us</h3>

            <ul className="space-y-5">
              <li className="flex gap-3 items-start">
                <MapPin size={22} className="text-blue-500 mt-1" />

                <span>Bangalore, Karnataka, India</span>
              </li>

              <li className="flex gap-3 items-center">
                <Phone size={20} className="text-blue-500" />

                <span>+91 98765 43210</span>
              </li>

             <li className="flex gap-3 items-center">
                <Mail size={20} className="text-blue-500" />

                <span>info@softtech.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

     <div className="border-t border-gray-800">
  <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
          <p>© 2026 SoftTech. All Rights Reserved.</p>

        <div className="flex gap-5">
            <span className="cursor-pointer hover:text-blue-500">
              Privacy Policy
            </span>

            <span
              className="
              cursor-pointer
              hover:text-blue-500
            "
            >
              Terms & Conditions
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
