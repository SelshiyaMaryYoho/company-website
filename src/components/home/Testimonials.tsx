import {
  Star,
  Quote,
} from "lucide-react";


const Testimonials = () => {


  const testimonials = [
    {
      name: "Arun Kumar",
      role: "Business Owner",
      review:
        "The team delivered an excellent software solution with great quality and support. They understood our requirements perfectly.",
    },


    {
      name: "Priya Sharma",
      role: "Startup Founder",
      review:
        "Amazing experience working with the developers. The application was modern, fast and user friendly.",
    },


    {
      name: "Rahul Verma",
      role: "Project Manager",
      review:
        "Professional team with strong technical knowledge. They completed our project on time.",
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
            Testimonials
          </span>



          <h2 className="
            mt-3
            text-3xl
            md:text-4xl
            font-bold
            text-gray-900
          ">

            What Our Clients Say

          </h2>




          <p className="
            mt-4
            text-gray-600
          ">

            Our clients trust us for delivering
            reliable and innovative solutions.

          </p>


        </div>







        {/* Cards */}

        <div className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-8
        ">


          {
            testimonials.map((item)=>(


              <div
                key={item.name}
                className="
                  bg-gray-50
                  rounded-2xl
                  p-7
                  border
                  border-gray-100
                  hover:shadow-lg
                  transition
                "
              >



                {/* Quote Icon */}

                <Quote
                  className="
                    text-blue-600
                    mb-5
                  "
                  size={35}
                />





                {/* Review */}

                <p className="
                  text-gray-600
                  leading-7
                ">

                  "{item.review}"

                </p>





                {/* Rating */}

                <div className="
                  flex
                  gap-1
                  mt-5
                ">


                  {
                    [1,2,3,4,5].map((star)=>(

                      <Star
                        key={star}
                        size={18}
                        className="
                          fill-yellow-400
                          text-yellow-400
                        "
                      />

                    ))
                  }


                </div>







                {/* Client */}

                <div className="
                  mt-6
                ">


                  <h3 className="
                    font-semibold
                    text-gray-900
                  ">

                    {item.name}

                  </h3>




                  <p className="
                    text-sm
                    text-gray-500
                  ">

                    {item.role}

                  </p>



                </div>



              </div>


            ))
          }



        </div>




      </div>


    </section>

  );
};


export default Testimonials;