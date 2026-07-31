import { FaRegCheckCircle } from "react-icons/fa";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "Go", "Java", "C/C++"]
  },
  {
    title: "Frontend & Mobile",
    skills: ["React", "Next.js", "React Native", "Tailwind CSS", "HTML/CSS"] 
  },
  {
    title: "Backend & Databases",
    skills: ["Django", "Express.js", "Gin", "PostgreSQL", "MongoDB", "Redis"] 
  },
  {
    title: "DevOps & Cloud", 
    skills: ["Docker", "Vercel", "Render", "Cloudinary"]
  },
  {
    title: "Tools & Testing",
    skills: ["Git", "Postman", "K6", "Supervisor"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-primary">
            Technical Skills
          </h2>
          <p className="mt-2 text-lg text-secondary">
            Technologies and tools that I have worked with
          </p>
          <div className="mt-6 w-24 h-1 bg-gray-600 mx-auto rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {skillCategories.map((category, index) => (
            <div key={index} className="bg-white/5 p-6 rounded-xl border border-gray-200/20">
                <h3 className="text-xl font-semibold text-primary mb-4 border-b border-gray-600 pb-2">
                    {category.title}
                </h3>
                <ul className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="flex items-center text-secondary">
                        <FaRegCheckCircle className="w-4 h-4 mr-2 text-blue-500 flex-shrink-0" />
                        <span className="font-medium">{skill}</span>
                    </li>
                    ))}
                </ul>
            </div>
            ))}
        </div>

      </div>
    </section>
  );
}