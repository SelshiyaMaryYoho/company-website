import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Technologies", path: "/technologies" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          
          <NavLink to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
              S
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-800">SoftTech</h1>
              <p className="text-xs text-gray-500">Software Solutions</p>
            </div>
          </NavLink>

          
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `font-medium transition ${isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <button className="hidden md:block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>

         
          <button className="md:hidden text-gray-700" onClick={() => setOpen(!open)}>
            {open ? <X size={30}/> : <Menu size={30}/>}
          </button>

        </div>
      </div>

     
      {open && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <nav className="flex flex-col p-5 gap-4">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-2 font-medium ${isActive ? "text-blue-600" : "text-gray-700"}`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <button className="bg-blue-600 text-white py-3 rounded-lg">
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;