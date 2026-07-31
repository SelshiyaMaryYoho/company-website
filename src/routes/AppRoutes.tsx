import {
  Routes,
  Route
} from "react-router-dom";


import MainLayout from "../layouts/MainLayouts";


import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Technologies from "../pages/Technologies";
import Projects from "../pages/Projects";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";


const AppRoutes = () => {

  return (

    <Routes>

      <Route  element={<MainLayout />}>

        <Route  path="/"  element={<Home />}  />

        <Route  path="/about"  element={<About />}  />

        <Route  path="/services"   element={<Services />}  />

        <Route   path="/technologies"  element={<Technologies />} />

        <Route  path="/projects"  element={<Projects />} />

        <Route  path="/contact"  element={<Contact />}  />

      </Route>

      <Route path="*"  element={<NotFound />}  />

    </Routes>

  );
};


export default AppRoutes;