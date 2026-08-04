

const ProjectTechnologies = () => {


  const technologies = [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "MongoDB",
    "React Native",
    "Firebase",
    "Docker",
    "AWS",
    "Git",
    "REST API",
  ];


  return (

    <section className="bg-white py-20">


      <div className="mx-auto max-w-7xl px-6">


        <div className="text-center mb-12">

          <span className="text-blue-600 font-semibold text-sm uppercase">
            Technologies
          </span>

          <h2 className=" mt-4 text-3xl font-bold text-gray-900 ">

            Technologies Used In Our Projects

          </h2>

        </div>




        <div className=" flex flex-wrap justify-center gap-4 ">


          {
            technologies.map((tech)=>(

              <span
                key={tech}
                className=" rounded-full bg-gray-100 px-6  py-3  font-medium text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition " >

                {tech}

              </span>

            ))
          }


        </div>


      </div>


    </section>

  );

};


export default ProjectTechnologies;