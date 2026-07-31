import {
  Code2,
  Database,
  Cloud,
  Smartphone,
  Layers,
  Server,
} from "lucide-react";


const Technologies = () => {


  const technologies = [
    {
      name: "React.js",
      description: "Modern frontend development",
      icon: <Code2 size={30} />,
    },
    {
      name: "TypeScript",
      description: "Reliable and scalable code",
      icon: <Layers size={30} />,
    },
    {
      name: "Node.js",
      description: "Powerful backend solutions",
      icon: <Server size={30} />,
    },
    {
      name: "MongoDB",
      description: "Flexible database systems",
      icon: <Database size={30} />,
    },
    {
      name: "Cloud",
      description: "Secure cloud infrastructure",
      icon: <Cloud size={30} />,
    },
    {
      name: "Mobile Apps",
      description: "Android & iOS applications",
      icon: <Smartphone size={30} />,
    },
  ];



  return (

    <section className="
      py-20
      bg-white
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

          <h2 className="
            text-3xl
            md:text-4xl
            font-bold
            text-gray-900
          ">
            Technologies We Use
          </h2>


          <p className="
            mt-4
            text-gray-600
          ">
            We use modern technologies to build
            fast, secure and scalable digital solutions.
          </p>


        </div>





        {/* Cards */}

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        ">


          {
            technologies.map((item)=>(

              <div
                key={item.name}
                className="
                  p-6
                  rounded-2xl
                  border
                  border-gray-100
                  bg-gray-50
                  hover:bg-white
                  hover:shadow-lg
                  transition
                "
              >


                <div className="
                  w-14
                  h-14
                  rounded-xl
                  bg-blue-100
                  text-blue-600
                  flex
                  items-center
                  justify-center
                  mb-5
                ">

                  {item.icon}

                </div>



                <h3 className="
                  text-xl
                  font-semibold
                  text-gray-900
                ">

                  {item.name}

                </h3>



                <p className="
                  mt-2
                  text-gray-600
                ">

                  {item.description}

                </p>



              </div>

            ))
          }


        </div>


      </div>


    </section>

  );
};


export default Technologies;