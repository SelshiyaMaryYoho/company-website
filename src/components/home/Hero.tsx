import {
  ArrowRight,
  Code2,
  Globe,
  Smartphone,
  Sparkles,
} from "lucide-react";


const Hero = () => {

  return (

    <section className="
      relative
      pt-32
      pb-20
      overflow-hidden
      bg-gradient-to-br
      from-blue-50
      via-white
      to-purple-50
    ">


      {/* Background Design */}

      <div className="
        absolute
        top-20
        right-0
        w-72
        h-72
        bg-blue-200
        rounded-full
        blur-3xl
        opacity-40
      ">
      </div>


      <div className="
        absolute
        bottom-0
        left-0
        w-72
        h-72
        bg-purple-200
        rounded-full
        blur-3xl
        opacity-40
      ">
      </div>



      <div className="
        max-w-7xl
        mx-auto
        px-6
        relative
        z-10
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


            <div className="
              inline-flex
              items-center
              gap-2
              bg-blue-100
              text-blue-600
              px-4
              py-2
              rounded-full
              text-sm
              font-medium
              mb-6
            ">

              <Sparkles size={18}/>

              Innovative Software Solutions

            </div>




            <h1 className="
              text-4xl
              md:text-5xl
              lg:text-6xl
              font-bold
              leading-tight
              text-gray-900
            ">

              Build Digital Solutions
              <span className="
                text-blue-600
              ">
                {" "}That Grow Your Business
              </span>


            </h1>





            <p className="
              mt-6
              text-lg
              text-gray-600
              leading-8
              max-w-xl
            ">

              We create modern websites, mobile applications,
              and software solutions using the latest technologies
              to help businesses succeed in the digital world.

            </p>






            {/* Buttons */}

            <div className="
              flex
              flex-col
              sm:flex-row
              gap-4
              mt-8
            ">


              <button className="
                bg-blue-600
                text-white
                px-7
                py-3
                rounded-lg
                font-medium
                flex
                items-center
                justify-center
                gap-2
                hover:bg-blue-700
                transition
              ">

                Get Started

                <ArrowRight size={18}/>

              </button>




              <button className="
                border
                border-gray-300
                px-7
                py-3
                rounded-lg
                font-medium
                hover:border-blue-600
                hover:text-blue-600
                transition
              ">

                Explore Services

              </button>


            </div>






            {/* Statistics */}

            <div className="
              grid
              grid-cols-2
              sm:grid-cols-4
              gap-5
              mt-12
            ">



              <div>

                <h3 className="
                  text-3xl
                  font-bold
                  text-gray-900
                ">
                  50+
                </h3>

                <p className="
                  text-sm
                  text-gray-500
                ">
                  Projects
                </p>

              </div>





              <div>

                <h3 className="
                  text-3xl
                  font-bold
                  text-gray-900
                ">
                  30+
                </h3>

                <p className="
                  text-sm
                  text-gray-500
                ">
                  Clients
                </p>

              </div>





              <div>

                <h3 className="
                  text-3xl
                  font-bold
                  text-gray-900
                ">
                  5+
                </h3>

                <p className="
                  text-sm
                  text-gray-500
                ">
                  Years
                </p>

              </div>





              <div>

                <h3 className="
                  text-3xl
                  font-bold
                  text-gray-900
                ">
                  24/7
                </h3>

                <p className="
                  text-sm
                  text-gray-500
                ">
                  Support
                </p>

              </div>



            </div>



          </div>








          {/* Right Side Innovation Card */}


          <div className="
            relative
            flex
            justify-center
          ">


            <div className="
              w-full
              max-w-md
              bg-white
              rounded-3xl
              shadow-xl
              p-8
              border
              border-gray-100
            ">



              <div className="
                flex
                justify-between
                items-center
                mb-8
              ">


                <h3 className="
                  text-xl
                  font-bold
                ">
                  Our Technology
                </h3>


                <Code2
                  className="text-blue-600"
                  size={30}
                />


              </div>




              <div className="
                space-y-5
              ">



                <div className="
                  flex
                  items-center
                  gap-4
                  bg-blue-50
                  p-4
                  rounded-xl
                ">

                  <Globe
                    className="text-blue-600"
                  />

                  <div>

                    <h4 className="
                      font-semibold
                    ">
                      Web Development
                    </h4>

                    <p className="
                      text-sm
                      text-gray-500
                    ">
                      Modern Web Apps
                    </p>

                  </div>

                </div>





                <div className="
                  flex
                  items-center
                  gap-4
                  bg-purple-50
                  p-4
                  rounded-xl
                ">

                  <Smartphone
                    className="text-purple-600"
                  />

                  <div>

                    <h4 className="
                      font-semibold
                    ">
                      Mobile Apps
                    </h4>

                    <p className="
                      text-sm
                      text-gray-500
                    ">
                      Android & iOS
                    </p>

                  </div>

                </div>





                <div className="
                  bg-gray-900
                  text-white
                  p-5
                  rounded-xl
                ">

                  <p className="
                    text-sm
                    text-gray-300
                  ">
                    Powered By
                  </p>


                  <h4 className="
                    text-lg
                    font-semibold
                    mt-2
                  ">
                    React • TypeScript • Cloud
                  </h4>


                </div>



              </div>



            </div>



          </div>



        </div>


      </div>


    </section>

  );
};


export default Hero;