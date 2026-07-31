import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Home() {
    return (
        <section id="home" className="flex min-h-screen flex-col-reverse items-center justify-center gap-10 px-6 py-12 md:flex-row md:gap-16 lg:gap-24">
            <div className="flex flex-col justify-center text-center md:text-left">
                <h1 className="text-4xl font-bold text-primary sm:text-5xl">Deanson Choo</h1>
                <div className="mt-3 flex items-center justify-center gap-4 md:justify-start">
                    <Link href="https://github.com/Deanson-Choo" target="_blank">
                        <FaGithub className="text-secondary text-2xl hover:opacity-70" />
                    </Link>
                    <Link href="https://www.linkedin.com/in/Deanson-Choo/" target="_blank">
                        <FaLinkedin className="text-secondary text-2xl hover:opacity-70" />
                    </Link>
                    <Link
                        className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-primary transition-colors hover:cursor-pointer hover:bg-accent/80"
                        href="/Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        download="Deanson_Choo_Resume.pdf"
                    >
                        Download Resume
                    </Link>
                </div>
            </div>
            <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
                <Image
                    src="/profile_pic.jpg"
                    alt="Profile Picture"
                    fill
                    sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, 16rem"
                    className="rounded-full object-cover"
                />
            </div>
        </section>
    )
}