"use client";
import Link from "next/link";

export default function NavBar() {
    const handleSectionClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
        event.preventDefault();

        const section = document.getElementById(sectionId);

        if (!section) {
            return;
        }

        section.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${sectionId}`);
    };

    return (
        <div className="sticky top-0 z-50 flex flex-col items-center justify-between gap-3 bg-background px-4 py-4 opacity-80 backdrop-blur-md sm:flex-row sm:px-8 sm:py-5 lg:px-16">
            <Link
                href="/"
                className="font-bold text-primary hover:opacity-80 hover:cursor-pointer"
            >
                Deanson Choo
            </Link>
            <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-7 lg:gap-10">
                <Link href="#home" onClick={(event) => handleSectionClick(event, "home")} className="text-sm font-bold text-primary hover:opacity-80 hover:cursor-pointer sm:text-base">Home</Link>
                <Link href="#about" onClick={(event) => handleSectionClick(event, "about")} className="text-sm font-bold text-primary hover:opacity-80 hover:cursor-pointer sm:text-base">About</Link>
                <Link href="#skills" onClick={(event) => handleSectionClick(event, "skills")} className="text-sm font-bold text-primary hover:opacity-80 hover:cursor-pointer sm:text-base">Skills</Link>
                <Link href="#projects" onClick={(event) => handleSectionClick(event, "projects")} className="text-sm font-bold text-primary hover:opacity-80 hover:cursor-pointer sm:text-base">Projects</Link>
                <Link href="#contact" onClick={(event) => handleSectionClick(event, "contact")} className="text-sm font-bold text-primary hover:opacity-80 hover:cursor-pointer sm:text-base">Contact</Link>
            </nav>
        </div>
    )
}