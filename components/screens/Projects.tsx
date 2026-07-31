import ProjectCard from "@/components/ProjectCard";

// Add more projects to this array as needed
const projects = [
    {
        title: "ReccoMe",
        techs: ["React Native", "Tailwind CSS", "Express.js", "PostgreSQL", "Mapbox"],
        description:
            "Developed a food-mapping mobile application for users to log, rate and track their favourite restaurants on an interactive map.",
        githubUrl: "https://github.com/Deanson-Choo/ReccoMe",
        imageSrc: "/projects/recco_me/showcase.png",
        imageAlt: "ReccoMe project screenshot",
    },
    {
        title: "Movie Booker",
        techs: ["Next.js", "Tailwind CSS", "Go", "PostgreSQL", "Redis", "K6", "Docker"],
        description:
            "Developed a cinema booking application engineered to handle high-concurrency ticketing scenarios.",
        githubUrl: "https://github.com/Deanson-Choo/MovieBooker",
        projectUrl: "https://movie-booker-one.vercel.app",
        imageSrc: "/projects/movie_booker/showcase.png",
        imageAlt: "Movie Booker project screenshot",
    },
    {
        title: "URL Shortener",
        techs: ["Next.js", "Tailwind CSS", "MongoDB"],
        description:
            "Developed a simple URL shortening service that allows users to create shortened links",
        githubUrl: "https://github.com/Deanson-Choo/URL_Shortener",
        projectUrl: "https://url-shortener-eight-pink.vercel.app",
        imageSrc: "/projects/url_shortener/URL_Shortener.png",
        imageAlt: "URL Shortener project screenshot",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="min-h-screen flex flex-col py-16 px-6">
            <div className="max-w-xl w-full space-y-6 mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-primary">
                        Projects
                    </h2>
                    <div className="mt-6 w-24 h-1 bg-gray-600 mx-auto rounded-full"></div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 w-full flex flex-col gap-14 md:gap-20 lg:gap-24">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.title}
                        isImageLeft={index % 2 === 1}
                        title={project.title}
                        techs={project.techs}
                        description={project.description}
                        githubUrl={project.githubUrl}
                        projectUrl={project.projectUrl}
                        imageSrc={project.imageSrc}
                        imageAlt={project.imageAlt}
                    />
                ))}
            </div>
        </section>
    );
}