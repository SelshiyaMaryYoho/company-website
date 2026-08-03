import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQ = () => {

  const [activeIndex, setActiveIndex] = useState<number | null>(null);


  const questions = [
    {
      question: "What services does your company provide?",
      answer:
        "We provide web development, mobile app development, UI/UX design, custom software development, cloud solutions, testing and IT consulting services.",
    },

    {
      question: "How long does it take to complete a project?",
      answer:
        "Project duration depends on the complexity and requirements. After understanding your needs, we provide a clear timeline.",
    },

    {
      question: "Which technologies do you use?",
      answer:
        "We work with modern technologies like React, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, cloud platforms and more.",
    },

    {
      question: "Do you provide maintenance and support?",
      answer:
        "Yes, we provide continuous support, maintenance, updates and improvements after project delivery.",
    },

    {
      question: "Can you redesign an existing website or application?",
      answer:
        "Yes, we can redesign existing websites and applications with modern UI, improved performance and better user experience.",
    },

    {
      question: "Do you work with startups and small businesses?",
      answer:
        "Yes, we help startups and small businesses build affordable and scalable digital solutions.",
    },
  ];


  return (
    <section className="bg-gray-50 py-20">

      <div className="mx-auto max-w-5xl px-6">


       

        <div className="mb-12 text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            FAQ
          </span>


          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Frequently Asked Questions
          </h2>


          <p className="mt-4 text-gray-600">
            Find answers to common questions about our services and process.
          </p>

        </div>





       

        <div className="space-y-4">


          {
            questions.map((item,index)=>(
              
              <div
                key={item.question}
                className="rounded-2xl bg-white shadow-sm"
              >


                <button
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === index ? null : index
                    )
                  }
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    p-6
                    text-left
                  "
                >

                  <h3 className="font-semibold text-gray-900">
                    {item.question}
                  </h3>


                  {
                    activeIndex === index
                    ?
                    <Minus
                      className="text-blue-600"
                      size={22}
                    />
                    :
                    <Plus
                      className="text-blue-600"
                      size={22}
                    />
                  }


                </button>





                {
                  activeIndex === index && (

                    <div className="
                      border-t
                      px-6
                      py-5
                      text-gray-600
                      leading-7
                    ">

                      {item.answer}

                    </div>

                  )
                }


              </div>

            ))
          }


        </div>


      </div>

    </section>
  );
};


export default FAQ;