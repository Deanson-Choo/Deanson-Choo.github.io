import Link from "next/link";
import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";

type ProjectCardProps = {
    isImageLeft: boolean;
    title: string;
    techs: string[];
    description: string;
    githubUrl: string;
    projectUrl?: string;
    imageSrc: string;
    imageAlt: string;
};

export default function ProjectCard({ isImageLeft, title, techs, description, githubUrl, projectUrl, imageSrc, imageAlt }: ProjectCardProps) {
    const textContent = (
        <div className="flex flex-1 flex-col justify-center gap-4">
            <h3 className="text-2xl font-bold text-primary">{title}</h3>
            <div className="flex flex-wrap gap-2">
                {techs.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-white/5 text-sm text-secondary border border-gray-200/20 rounded-full">
                        {tech}
                    </span>
                ))}
            </div>
            <p className="w-full max-w-full text-sm leading-relaxed text-secondary lg:max-w-[80%]">
                {description}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4 sm:gap-6">
                <Link href={githubUrl} target="_blank" className="bg-accent hover:bg-accent/80 text-primary font-semibold px-5 py-2 rounded transition-colors">
                    View Github
                </Link>
                {projectUrl && (
                    <Link href={projectUrl} target="_blank" className="text-primary font-medium border-b border-gray-200 flex items-center gap-1 hover:text-secondary transition-colors">
                        <p>View Project</p>
                        <FiExternalLink/>
                    </Link>
                )}
            </div>
        </div>
    );

    const imageContent = (
        <div className="flex flex-1 items-center justify-center">
            <div className="relative h-[220px] w-full max-w-[480px] overflow-hidden rounded-lg border border-gray-200/20 bg-gray-900 sm:h-[260px] lg:h-[280px]">
                <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, 100vw"
                    className="object-cover"
                />
            </div>
        </div>
    );

    return (
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-12">
            {isImageLeft ? (
                <>
                    {imageContent}
                    {textContent}
                </>
            ) : (
                <>
                    {textContent}
                    {imageContent}
                </>
            )}
        </div>
    );
}
