import {
  Globe,
  Smartphone,
  ShoppingCart,
  GraduationCap,
  Building2,
} from "lucide-react";


const Categories = () => {


  const categories = [
    {
      title:"Web Applications",
      icon:<Globe size={30}/>,
      count:"20+ Projects"
    },

    {
      title:"Mobile Apps",
      icon:<Smartphone size={30}/>,
      count:"15+ Projects"
    },

    {
      title:"E-Commerce",
      icon:<ShoppingCart size={30}/>,
      count:"10+ Projects"
    },

    {
      title:"Education",
      icon:<GraduationCap size={30}/>,
      count:"8+ Projects"
    },

    {
      title:"Enterprise",
      icon:<Building2 size={30}/>,
      count:"12+ Projects"
    },
  ];


  return (

    <section className="bg-gray-50 py-20">


      <div className="mx-auto max-w-7xl px-6">


        <div className="text-center mb-12">

          <h2 className="
            text-3xl
            font-bold
            text-gray-900
          ">

            Project Categories

          </h2>

        </div>



        <div className="
          grid
          gap-6
          sm:grid-cols-2
          lg:grid-cols-5
        ">


          {
            categories.map((item)=>(

              <div
                key={item.title}
                className="
                  rounded-2xl
                  bg-white
                  p-6
                  text-center
                  shadow-sm
                  hover:shadow-lg
                  transition
                "
              >

                <div className="
                  mx-auto
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-100
                  text-blue-600
                ">

                  {item.icon}

                </div>


                <h3 className="
                  mt-4
                  font-semibold
                ">

                  {item.title}

                </h3>


                <p className="
                  mt-2
                  text-sm
                  text-gray-500
                ">

                  {item.count}

                </p>


              </div>

            ))
          }


        </div>


      </div>


    </section>

  );
};


export default Categories;