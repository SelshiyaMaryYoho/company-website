import {
  ArrowRight,
  MessageCircle,
} from "lucide-react";

import { Link } from "react-router-dom";


const CTA = () => {


  return (

    <section className="
      py-20
      bg-gradient-to-r
      from-blue-600
      to-purple-600
    ">


      <div className="
        max-w-7xl
        mx-auto
        px-6
      ">


        <div className="
          bg-white/10
          backdrop-blur-md
          rounded-3xl
          p-8
          md:p-14
          text-center
        ">



          {/* Icon */}

          <div className="
            w-16
            h-16
            mx-auto
            rounded-full
            bg-white
            text-blue-600
            flex
            items-center
            justify-center
            mb-6
          ">

            <MessageCircle size={32}/>

          </div>







          <h2 className="
            text-3xl
            md:text-5xl
            font-bold
            text-white
            leading-tight
          ">

            Have an Idea?
            <br />

            Let's Build Something Amazing

          </h2>






          <p className="
            mt-5
            max-w-2xl
            mx-auto
            text-blue-100
            text-lg
            leading-8
          ">

            Partner with us to transform your ideas
            into powerful digital solutions that
            create real business impact.

          </p>







          <div className="
            mt-8
            flex
            flex-col
            sm:flex-row
            justify-center
            gap-4
          ">




            <Link
              to="/contact"
              className="
                bg-white
                text-blue-600
                px-8
                py-3
                rounded-lg
                font-semibold
                flex
                items-center
                justify-center
                gap-2
                hover:bg-gray-100
                transition
              "
            >

              Contact Us

              <ArrowRight size={18}/>

            </Link>





            <Link
              to="/projects"
              className="
                border
                border-white
                text-white
                px-8
                py-3
                rounded-lg
                font-semibold
                hover:bg-white
                hover:text-blue-600
                transition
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


export default CTA;