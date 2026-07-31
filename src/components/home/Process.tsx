import {
  ClipboardList,
  PenTool,
  Code2,
  TestTube,
  Rocket,
} from "lucide-react";


const Process = () => {


  const steps = [
    {
      number: "01",
      title: "Requirement Analysis",
      description:
        "We understand your business goals, requirements and project expectations.",
      icon: <ClipboardList size={28} />,
    },

    {
      number: "02",
      title: "UI/UX Design",
      description:
        "Our designers create simple, attractive and user-friendly designs.",
      icon: <PenTool size={28} />,
    },

    {
      number: "03",
      title: "Development",
      description:
        "Developers build secure and scalable solutions using modern technologies.",
      icon: <Code2 size={28} />,
    },

    {
      number: "04",
      title: "Testing",
      description:
        "We test applications to ensure performance, security and reliability.",
      icon: <TestTube size={28} />,
    },

    {
      number: "05",
      title: "Deployment & Support",
      description:
        "We launch your product and provide continuous support.",
      icon: <Rocket size={28} />,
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
          mb-14
        ">


          <span className="
            text-blue-600
            font-semibold
            text-sm
            uppercase
          ">
            Our Process
          </span>



          <h2 className="
            mt-3
            text-3xl
            md:text-4xl
            font-bold
            text-gray-900
          ">

            How We Build Solutions

          </h2>



          <p className="
            mt-4
            text-gray-600
          ">

            A simple and effective development process
            that helps us deliver quality software.

          </p>


        </div>






        {/* Process Steps */}

        <div className="
          relative
        ">


          {/* Desktop Line */}

          <div className="
            hidden
            lg:block
            absolute
            top-16
            left-0
            right-0
            h-1
            bg-blue-100
          ">
          </div>




          <div className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-5
            gap-8
            relative
          ">



            {
              steps.map((step)=>(


                <div
                  key={step.number}
                  className="
                    text-center
                  "
                >



                  {/* Icon */}

                  <div className="
                    mx-auto
                    w-16
                    h-16
                    rounded-full
                    bg-blue-600
                    text-white
                    flex
                    items-center
                    justify-center
                    relative
                    z-10
                  ">

                    {step.icon}

                  </div>





                  {/* Number */}

                  <span className="
                    block
                    mt-4
                    text-blue-600
                    font-bold
                  ">

                    {step.number}

                  </span>





                  <h3 className="
                    mt-2
                    text-lg
                    font-semibold
                    text-gray-900
                  ">

                    {step.title}

                  </h3>





                  <p className="
                    mt-3
                    text-sm
                    text-gray-600
                    leading-6
                  ">

                    {step.description}

                  </p>



                </div>


              ))
            }



          </div>


        </div>



      </div>


    </section>

  );
};


export default Process;