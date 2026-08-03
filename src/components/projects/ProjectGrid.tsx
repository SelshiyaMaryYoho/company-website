import { ExternalLink } from "lucide-react";

const ProjectGrid = () => {

  const projects = [
    {
      title: "Learning Management System",
      category: "Education",
      description:
        "A complete online learning platform for students, teachers and institutions.",
      technologies: ["React", "TypeScript", "Node.js"],
    },

    {
      title: "E-Commerce Platform",
      category: "Shopping",
      description:
        "A modern online shopping solution with product management and secure transactions.",
      technologies: ["React", "MongoDB", "Express"],
    },

    {
      title: "Business Management System",
      category: "Enterprise",
      description:
        "A business solution to manage employees, operations and reports.",
      technologies: ["React", "API", "Database"],
    },

    {
      title: "Healthcare Application",
      category: "Healthcare",
      description:
        "Digital healthcare platform for managing appointments and patient information.",
      technologies: ["React Native", "Node.js"],
    },

    {
      title: "Portfolio Website",
      category: "Web Design",
      description:
        "Modern responsive website designed for professional branding.",
      technologies: ["React", "Tailwind CSS"],
    },

    {
      title: "Mobile Application",
      category: "Mobile",
      description:
        "Cross-platform mobile application with smooth user experience.",
      technologies: ["React Native", "Firebase"],
    },
  ];


  return (

    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-6">


        <div className="mb-12 text-center">

          <span className="text-sm font-semibold uppercase text-blue-600">
            Portfolio
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            Featured Projects
          </h2>

          <p className="mt-4 text-gray-600">
            Some of our innovative solutions created for different industries.
          </p>

        </div>



        <div className="
          grid
          gap-8
          md:grid-cols-2
          lg:grid-cols-3
        ">


          {
            projects.map((project)=>(

              <div
                key={project.title}
                className="
                  overflow-hidden
                  rounded-3xl
                  border
                  bg-white
                  transition
                  hover:-translate-y-2
                  hover:shadow-xl
                "
              >


                <div className="
                  flex
                  h-48
                  items-center
                  justify-center
                  bg-linear-to-br
                  from-blue-600
                  to-purple-600
                  text-5xl
                  font-bold
                  text-white
                ">

                  {project.title.charAt(0)}

                </div>



                <div className="p-6">


                  <span className="
                    rounded-full
                    bg-blue-100
                    px-3
                    py-1
                    text-xs
                    text-blue-600
                  ">

                    {project.category}

                  </span>


                  <h3 className="
                    mt-4
                    text-xl
                    font-bold
                    text-gray-900
                  ">

                    {project.title}

                  </h3>


                  <p className="
                    mt-3
                    text-gray-600
                  ">

                    {project.description}

                  </p>



                  <div className="
                    mt-5
                    flex
                    flex-wrap
                    gap-2
                  ">

                    {
                      project.technologies.map((tech)=>(

                        <span
                          key={tech}
                          className="
                            rounded-full
                            bg-gray-100
                            px-3
                            py-1
                            text-xs
                          "
                        >

                          {tech}

                        </span>

                      ))
                    }

                  </div>



                  <button className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    text-blue-600
                    font-semibold
                  ">

                    View Details

                    <ExternalLink size={18}/>

                  </button>



                </div>


              </div>


            ))
          }


        </div>


      </div>

    </section>

  );

};


export default ProjectGrid;