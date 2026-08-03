import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  Bug,
  Rocket,
  Headphones,
} from "lucide-react";

const Process = () => {
  const process = [
    {
      number: "01",
      title: "Requirement Analysis",
      description: "We understand your business goals and gather project requirements.",
      icon: <Search size={28} />,
    },
    {
      number: "02",
      title: "Planning",
      description: "We create a roadmap, timeline and technology strategy.",
      icon: <ClipboardList size={28} />,
    },
    {
      number: "03",
      title: "UI / UX Design",
      description: "Designing clean, modern and user-friendly interfaces.",
      icon: <Palette size={28} />,
    },
    {
      number: "04",
      title: "Development",
      description: "Building secure, scalable and high-performance applications.",
      icon: <Code2 size={28} />,
    },
    {
      number: "05",
      title: "Testing",
      description: "Testing every feature to ensure quality and reliability.",
      icon: <Bug size={28} />,
    },
    {
      number: "06",
      title: "Deployment",
      description: "Launching the application to production smoothly.",
      icon: <Rocket size={28} />,
    },
    {
      number: "07",
      title: "Support",
      description: "Providing maintenance, updates and technical support.",
      icon: <Headphones size={28} />,
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
       
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Development Process
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            How We Deliver Successful Projects
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Every project follows a structured development process to ensure
            quality, transparency and timely delivery.
          </p>
        </div>

        
        <div className="relative">
          
          <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 rounded bg-blue-100 lg:block"></div>

          <div className="space-y-10">
            {process.map((step, index) => (
              <div
                key={step.number}
                className={`flex flex-col items-center gap-6 lg:flex-row ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
              
                <div className="w-full rounded-2xl bg-white p-6 shadow-md lg:w-5/12">
                  <span className="text-sm font-bold text-blue-600">
                    Step {step.number}
                  </span>

                  <h3 className="mt-2 text-xl font-semibold text-gray-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {step.description}
                  </p>
                </div>

              
                <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
                  {step.icon}
                </div>

            
                <div className="hidden lg:block lg:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;