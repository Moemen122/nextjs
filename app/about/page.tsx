import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about my background, skills, professional experience, and technical expertise in web development.",
};

export default function About() {
  const skills = [
    { name: "JavaScript/TypeScript", level: 95 },
    { name: "React & Next.js", level: 90 },
    { name: "Node.js & Express", level: 85 },
    { name: "Python & Django", level: 80 },
    { name: "SQL & NoSQL", level: 85 },
    { name: "AWS & Cloud Services", level: 75 },
  ];

  const experience = [
    {
      role: "Senior Full Stack Developer",
      company: "Tech Company Inc.",
      period: "2021 - Present",
      description:
        "Leading development of enterprise web applications using modern technologies and agile methodologies.",
    },
    {
      role: "Full Stack Developer",
      company: "Digital Agency",
      period: "2019 - 2021",
      description:
        "Developed and maintained client websites and web applications with focus on performance and UX.",
    },
    {
      role: "Junior Developer",
      company: "Startup Co.",
      period: "2018 - 2019",
      description:
        "Contributed to various projects and learned industry best practices in a fast-paced environment.",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-blue-950">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Passionate developer dedicated to crafting exceptional digital
              experiences
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Introduction */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative h-96 rounded-2xl overflow-hidden">
                  <Image
                    src="/about-image.svg"
                    alt="Professional workspace"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Hi, I'm Moemen Madiouni
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                  <p>
                    I'm a full-stack developer with over 5 years of experience
                    building scalable web applications. My journey in tech
                    started with a curiosity about how things work, which
                    evolved into a passion for creating solutions that make a
                    real impact.
                  </p>
                  <p>
                    I specialize in modern JavaScript frameworks, cloud
                    architecture, and creating seamless user experiences. I
                    believe in writing clean, maintainable code and staying
                    current with industry best practices.
                  </p>
                  <p>
                    When I'm not coding, you'll find me contributing to
                    open-source projects, writing technical articles, or
                    exploring new technologies.
                  </p>
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="mb-20">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Technical Skills
              </h3>
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800"
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {skill.name}
                      </span>
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="mb-20">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Professional Experience
              </h3>
              <div className="max-w-3xl mx-auto space-y-8">
                {experience.map((exp, index) => (
                  <div
                    key={index}
                    className="relative pl-8 border-l-2 border-blue-600 dark:border-blue-400"
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {exp.role}
                        </h4>
                        <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 font-medium mb-2">
                        {exp.company}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Education */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-8 rounded-2xl border border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Education
                </h3>
                <div className="space-y-3 text-gray-600 dark:text-gray-400">
                  <p className="font-medium">
                    Bachelor of Science in Computer Science
                  </p>
                  <p>University Name, 2014-2018</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-8 rounded-2xl border border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Certifications
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li>• AWS Certified Solutions Architect</li>
                  <li>• Google Cloud Professional</li>
                  <li>• MongoDB Certified Developer</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
