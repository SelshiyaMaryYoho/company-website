import {
  ExternalLink,
} from "lucide-react";


const Projects = () => {


  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A complete online shopping platform with secure payments, product management and user-friendly experience.",
      technologies: [
        "React",
        "Node.js",
        "MongoDB",
      ],
    },


    {
      title: "Learning Management System",
      description:
        "A digital learning platform that helps students and institutions manage online education.",
      technologies: [
        "React",
        "TypeScript",
        "API",
      ],
    },


    {
      title: "Business Management System",
      description:
        "A custom software solution to manage business operations and improve productivity.",
      technologies: [
        "React",
        "Express",
        "Database",
      ],
    },


  ];



  return (

    <section className="
      py-20
      bg-gray-50
    ">


      <div className="
        max-w-7xl
        mx-auto
        px-6
      ">



        {/* Heading */}

        <div className="
          text-center
          max-w-2xl
          mx-auto
          mb-12
        ">


          <span className="
            text-blue-600
            font-semibold
            text-sm
            uppercase
          ">
            Our Projects
          </span>




          <h2 className="
            mt-3
            text-3xl
            md:text-4xl
            font-bold
            text-gray-900
          ">

            Featured Work

          </h2>




          <p className="
            mt-4
            text-gray-600
          ">

            Explore some of our innovative digital
            solutions created for different industries.

          </p>


        </div>







        {/* Project Cards */}

        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">



          {
            projects.map((project)=>(


              <div
                key={project.title}
                className="
                  bg-white
                  rounded-2xl
                  overflow-hidden
                  border
                  border-gray-100
                  hover:shadow-xl
                  transition
                "
              >



                {/* Image Placeholder */}

                <div className="
                  h-52
                  bg-gradient-to-br
                  from-blue-600
                  to-purple-600
                  flex
                  items-center
                  justify-center
                  text-white
                  text-5xl
                  font-bold
                ">

                  {project.title.charAt(0)}

                </div>






                {/* Content */}

                <div className="
                  p-6
                ">


                  <h3 className="
                    text-xl
                    font-semibold
                    text-gray-900
                  ">

                    {project.title}

                  </h3>




                  <p className="
                    mt-3
                    text-gray-600
                    leading-7
                    text-sm
                  ">

                    {project.description}

                  </p>






                  {/* Technology */}

                  <div className="
                    flex
                    flex-wrap
                    gap-2
                    mt-5
                  ">


                    {
                      project.technologies.map((tech)=>(

                        <span
                          key={tech}
                          className="
                            px-3
                            py-1
                            rounded-full
                            bg-blue-100
                            text-blue-600
                            text-xs
                            font-medium
                          "
                        >

                          {tech}

                        </span>

                      ))
                    }


                  </div>






                  <button
                    className="
                      mt-6
                      flex
                      items-center
                      gap-2
                      text-blue-600
                      font-medium
                      hover:gap-3
                      transition
                    "
                  >

                    View Project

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


export default Projects;