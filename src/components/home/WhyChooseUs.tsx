import {
  Lightbulb,
  ShieldCheck,
  Users,
  Rocket,
} from "lucide-react";


const WhyChooseUs = () => {


  const reasons = [
    {
      title: "Innovation First",
      description:
        "We use modern technologies and creative ideas to build future-ready digital solutions.",
      icon: <Lightbulb size={32} />,
    },

    {
      title: "Quality Driven",
      description:
        "We follow best coding practices, testing methods and quality standards.",
      icon: <ShieldCheck size={32} />,
    },

    {
      title: "Expert Team",
      description:
        "Our skilled developers and designers create solutions that match your business needs.",
      icon: <Users size={32} />,
    },

    {
      title: "Fast Delivery",
      description:
        "We use agile development methods to deliver projects efficiently and on time.",
      icon: <Rocket size={32} />,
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
            Why Choose Us
          </span>




          <h2 className="
            mt-3
            text-3xl
            md:text-4xl
            font-bold
            text-gray-900
          ">

            We Deliver More Than Software

          </h2>




          <p className="
            mt-4
            text-gray-600
            leading-7
          ">

            We combine technology, creativity and
            business understanding to create impactful
            digital solutions.

          </p>



        </div>





        {/* Cards */}

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-6
        ">



          {
            reasons.map((item)=>(


              <div
                key={item.title}
                className="
                  bg-white
                  p-7
                  rounded-2xl
                  border
                  border-gray-100
                  hover:shadow-xl
                  transition
                  text-center
                "
              >



                {/* Icon */}

                <div className="
                  mx-auto
                  w-16
                  h-16
                  rounded-full
                  bg-blue-100
                  text-blue-600
                  flex
                  items-center
                  justify-center
                ">

                  {item.icon}

                </div>





                <h3 className="
                  mt-6
                  text-xl
                  font-semibold
                  text-gray-900
                ">

                  {item.title}

                </h3>




                <p className="
                  mt-3
                  text-gray-600
                  leading-7
                  text-sm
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


export default WhyChooseUs;