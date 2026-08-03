import { ArrowRight, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceCTA = () => {
  return (
    <section className="bg-linear-to-r from-blue-600 to-purple-600 py-20">

      <div className="mx-auto max-w-7xl px-6">

        <div className="
          rounded-3xl
          bg-white/10
          p-8
          text-center
          backdrop-blur-md
          md:p-14
        ">



          <div className="
            mx-auto
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-white
            text-blue-600
          ">

            <MessageSquare size={32} />

          </div>





          <h2 className="
            mt-6
            text-3xl
            font-bold
            text-white
            md:text-5xl
          ">

            Ready To Build Your Next Project?

          </h2>





          <p className="
            mx-auto
            mt-5
            max-w-2xl
            text-lg
            leading-8
            text-blue-100
          ">

            Let's transform your ideas into powerful
            digital solutions with our expert software
            development team.

          </p>





          <div className="
            mt-8
            flex
            flex-col
            justify-center
            gap-4
            sm:flex-row
          ">


            <Link
              to="/contact"
              className="
                flex
                items-center
                justify-center
                gap-2
                rounded-lg
                bg-white
                px-8
                py-3
                font-semibold
                text-blue-600
                transition
                hover:bg-gray-100
              "
            >

              Contact Us

              <ArrowRight size={18}/>

            </Link>




            <Link
              to="/projects"
              className="
                rounded-lg
                border
                border-white
                px-8
                py-3
                font-semibold
                text-white
                transition
                hover:bg-white
                hover:text-blue-600
                text-center
              "
            >

              View Projects

            </Link>


          </div>



        </div>

      </div>

    </section>
  );
};

export default ServiceCTA;