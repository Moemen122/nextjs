import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore my portfolio of web applications, featuring e-commerce platforms, SaaS solutions, and data visualization projects.",
};

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  link: string;
  github: string;
  category: string;
}

async function getProjects(): Promise<Project[]> {
  // Server-side data fetching
  return [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A comprehensive online shopping solution featuring real-time inventory management, secure payment processing, and an intuitive admin dashboard.",
      image: "/project1.svg",
      technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      link: "#",
      github: "#",
      category: "Web Application",
    },
    {
      id: 2,
      title: "Task Management System",
      description:
        "Enterprise-grade project management tool with real-time collaboration, advanced analytics, and team workflow automation.",
      image: "/project2.svg",
      technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
      link: "#",
      github: "#",
      category: "SaaS Platform",
    },
    {
      id: 3,
      title: "Weather Analytics Dashboard",
      description:
        "Advanced weather forecasting platform with interactive visualizations, historical data analysis, and location-based alerts.",
      image: "/project3.svg",
      technologies: ["Next.js", "D3.js", "REST API", "Tailwind CSS"],
      link: "#",
      github: "#",
      category: "Data Visualization",
    },
  ];
}

export default async function Projects() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-blue-950">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              A selection of my recent work showcasing expertise in modern web
              development
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-xs font-medium text-gray-900 dark:text-white rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.link}
                      className="flex-1 text-center py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.github}
                      className="py-2 px-4 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg hover:border-blue-600 dark:hover:border-blue-400 transition-colors font-medium text-sm"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
