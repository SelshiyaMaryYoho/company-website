import {
  Code,
  Smartphone,
  Palette,
  Cloud,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";


const ServicesPreview = () => {


  const services = [
    {
      title: "Web Development",
      description:
        "Building fast, responsive and scalable websites and web applications using modern technologies.",
      icon: <Code size={32} />,
    },

    {
      title: "Mobile App Development",
      description:
        "Creating user-friendly Android and iOS applications with great performance.",
      icon: <Smartphone size={32} />,
    },

    {
      title: "UI/UX Design",
      description:
        "Designing beautiful and simple user interfaces with better user experience.",
      icon: <Palette size={32} />,
    },

    {
      title: "Cloud Solutions",
      description:
        "Providing secure and scalable cloud solutions for modern businesses.",
      icon: <Cloud size={32} />,
    },

    {
      title: "Software Testing",
      description:
        "Ensuring quality, security and reliability through effective testing.",
      icon: <ShieldCheck size={32} />,
    },

    {
      title: "Custom Software",
      description:
        "Developing customized software solutions based on business requirements.",
      icon: <Code size={32} />,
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


          <span className="
            text-blue-600
            font-semibold
            text-sm
            uppercase
          ">
            Our Services
          </span>



          <h2 className="
            mt-3
            text-3xl
            md:text-4xl
            font-bold
            text-gray-900
          ">

            What We Build

          </h2>



          <p className="
            mt-4
            text-gray-600
          ">

            We provide complete digital solutions
            to help businesses grow faster.

          </p>


        </div>





        {/* Service Cards */}

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        ">


          {
            services.map((service)=>(


              <div
                key={service.title}
                className="
                  group
                  bg-gray-50
                  p-7
                  rounded-2xl
                  border
                  border-gray-100
                  hover:bg-white
                  hover:shadow-xl
                  transition
                "
              >



                {/* Icon */}

                <div className="
                  w-16
                  h-16
                  rounded-xl
                  bg-blue-100
                  text-blue-600
                  flex
                  items-center
                  justify-center
                  group-hover:bg-blue-600
                  group-hover:text-white
                  transition
                ">

                  {service.icon}

                </div>





                <h3 className="
                  mt-6
                  text-xl
                  font-semibold
                  text-gray-900
                ">

                  {service.title}

                </h3>




                <p className="
                  mt-3
                  text-gray-600
                  leading-7
                ">

                  {service.description}

                </p>




                <button
                  className="
                    mt-5
                    flex
                    items-center
                    gap-2
                    text-blue-600
                    font-medium
                    hover:gap-3
                    transition
                  "
                >

                  Learn More

                  <ArrowRight size={18}/>


                </button>



              </div>


            ))
          }


        </div>



      </div>


    </section>

  );
};


export default ServicesPreview;