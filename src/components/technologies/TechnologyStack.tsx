import {
  Monitor,
  Server,
  Database,
  Smartphone,
  Cloud,
  GitBranch,
} from "lucide-react";

const TechnologyStack = () => {
  const stack = [
    {
      title: "Frontend",
      icon: <Monitor size={30} />,
      tech: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
    },
    {
      title: "Backend",
      icon: <Server size={30} />,
      tech: ["Node.js", "Express", "REST API"],
    },
    {
      title: "Database",
      icon: <Database size={30} />,
      tech: ["MongoDB", "MySQL", "Firebase"],
    },
    {
      title: "Mobile",
      icon: <Smartphone size={30} />,
      tech: ["React Native", "Android"],
    },
    {
      title: "Cloud",
      icon: <Cloud size={30} />,
      tech: ["AWS", "Docker"],
    },
    {
      title: "Version Control",
      icon: <GitBranch size={30} />,
      tech: ["Git", "GitHub"],
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold">
            Our Technology Stack
          </h2>

          <p className="mt-4 text-gray-600">
            We use industry-standard technologies to build high-quality software.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {stack.map((item) => (

            <div
              key={item.title}
              className="rounded-3xl border bg-gray-50 p-8 hover:shadow-xl transition"
            >

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {item.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">

                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white px-4 py-2 text-sm shadow"
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default TechnologyStack;