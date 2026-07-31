import {
  Award,
  Users,
  Briefcase,
  Clock,
} from "lucide-react";


const AboutPreview = () => {


  const stats = [
    {
      icon: <Briefcase size={28} />,
      number: "50+",
      title: "Projects Completed",
    },
    {
      icon: <Users size={28} />,
      number: "30+",
      title: "Happy Clients",
    },
    {
      icon: <Award size={28} />,
      number: "5+",
      title: "Years Experience",
    },
    {
      icon: <Clock size={28} />,
      number: "24/7",
      title: "Support",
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


        <div className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-12
          items-center
        ">




          {/* Left Content */}

          <div>


            <span className="
              text-blue-600
              font-semibold
              text-sm
              uppercase
              tracking-wide
            ">
              About Our Company
            </span>



            <h2 className="
              mt-4
              text-3xl
              md:text-4xl
              font-bold
              text-gray-900
              leading-tight
            ">

              Building Innovative
              <span className="
                text-blue-600
              ">
                {" "}Technology Solutions
              </span>

              For Modern Businesses

            </h2>




            <p className="
              mt-6
              text-gray-600
              leading-8
            ">

              We are a software development company
              focused on creating high-quality digital
              solutions. Our team helps businesses
              transform ideas into scalable websites,
              mobile applications, and enterprise software.

            </p>




            <p className="
              mt-4
              text-gray-600
              leading-8
            ">

              With modern technologies and innovative
              approaches, we deliver solutions that
              improve productivity and business growth.

            </p>



            <button
              className="
                mt-8
                bg-blue-600
                text-white
                px-7
                py-3
                rounded-lg
                hover:bg-blue-700
                transition
              "
            >

              Learn More

            </button>


          </div>






          {/* Right Stats */}

          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            gap-6
          ">


            {
              stats.map((item)=>(

                <div
                  key={item.title}
                  className="
                    bg-white
                    p-6
                    rounded-2xl
                    shadow-sm
                    hover:shadow-lg
                    transition
                    border
                    border-gray-100
                  "
                >


                  <div className="
                    w-14
                    h-14
                    bg-blue-100
                    text-blue-600
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    mb-5
                  ">

                    {item.icon}

                  </div>



                  <h3 className="
                    text-3xl
                    font-bold
                    text-gray-900
                  ">

                    {item.number}

                  </h3>



                  <p className="
                    mt-2
                    text-gray-600
                  ">

                    {item.title}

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


export default AboutPreview;