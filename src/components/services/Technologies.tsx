import {
  Monitor,
  Server,
  Database,
  Cloud,
  Smartphone,
  ShieldCheck,
} from "lucide-react";

const Technologies = () => {
  const technologyGroups = [
    {
      title: "Frontend",
      icon: <Monitor size={30} />,
      color: "bg-blue-100 text-blue-600",
      technologies: [
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "JavaScript",
      ],
    },
    {
      title: "Backend",
      icon: <Server size={30} />,
      color: "bg-green-100 text-green-600",
      technologies: [
        "Node.js",
        "Express.js",
        "REST API",
        "JWT Authentication",
      ],
    },
    {
      title: "Database",
      icon: <Database size={30} />,
      color: "bg-purple-100 text-purple-600",
      technologies: [
        "MongoDB",
        "MySQL",
        "Firebase",
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud size={30} />,
      color: "bg-cyan-100 text-cyan-600",
      technologies: [
        "AWS",
        "Docker",
        "Git",
        "GitHub",
      ],
    },
    {
      title: "Mobile",
      icon: <Smartphone size={30} />,
      color: "bg-pink-100 text-pink-600",
      technologies: [
        "React Native",
        "Flutter",
        "Android",
      ],
    },
    {
      title: "Security",
      icon: <ShieldCheck size={30} />,
      color: "bg-yellow-100 text-yellow-600",
      technologies: [
        "HTTPS",
        "JWT",
        "Data Encryption",
      ],
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

      

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Technology Stack
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Technologies We Work With
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            We use modern technologies to build secure,
            scalable and high-performance applications.
          </p>

        </div>

      

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {technologyGroups.map((group) => (

            <div
              key={group.title}
              className="rounded-3xl border border-gray-100 bg-gray-50 p-8 transition hover:-translate-y-2 hover:shadow-xl"
            >

              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${group.color}`}
              >
                {group.icon}
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-gray-900">
                {group.title}
              </h3>

              <div className="mt-6 flex flex-wrap gap-3">

                {group.technologies.map((tech) => (

                  <span
                    key={tech}
                    className="rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm"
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

export default Technologies;