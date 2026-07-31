import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="min-h-screen flex flex-col py-16 px-6">
            <div className="max-w-6xl w-full space-y-10 mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-primary">
                        About
                    </h2>
                    <div className="mt-6 w-24 h-1 bg-gray-600 mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
                    <div className="p-8 rounded-3xl flex w-full max-w-md flex-col gap-6 self-center border border-white/10 bg-white/5 lg:min-w-[320px] lg:max-w-[360px]">
                        <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden ring-4 ring-white/10 shadow-lg">
                            <Image
                                src="/profile_pic_2.jpg"
                                alt="Profile Picture"
                                fill
                                sizes="12rem"
                                className="object-cover object-center"
                            />
                        </div>

                        <div className="flex flex-col items-center text-center mt-2">
                            <div>
                                <p className="text-primary font-bold text-lg leading-tight">
                                    National University <br/> of Singapore
                                </p>
                                <p className="text-secondary text-sm font-medium mt-1">
                                    Computer Engineering
                                </p>
                            </div>

                            <div className="mt-4 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/10">
                                <p className="text-accent text-xs font-bold tracking-widest uppercase">
                                    Grad. 2027
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-8 lg:pt-4">
                        <div>
                            <h3 className="text-xl font-bold text-primary mb-4">About Me</h3>
                            <p className="text-secondary leading-relaxed lg:text-lg">
                                Hello! My name is Deanson Choo. I&apos;m a Computer Engineering student from National University of Singapore.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-primary mb-3">Expertise & Passion</h3>
                            <p className="text-secondary leading-relaxed lg:text-lg">
                                I have a strong passion for full-stack development and have experience in various programming languages and frameworks. I enjoy building applications and am always eager to improve my skills and knowledge.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-primary mb-3">Beyond Coding</h3>
                            <p className="text-secondary leading-relaxed lg:text-lg">
                                In my free time, I like to practice guitar and exercise. I also enjoy reading books and learning about new things in the tech industry.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}