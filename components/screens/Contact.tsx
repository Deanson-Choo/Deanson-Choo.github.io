"use client";

import Image from "next/image"
import { useForm } from '@formspree/react';

export default function Contact() {
    // Formspree handles the state for you
    const [state, handleSubmit] = useForm("xlgqkwkj");

    const labelClass = "block text-sm font-medium text-primary mb-2"
    const inputClass =
        "w-full rounded-lg border border-gray-600 px-4 py-3 text-secondary placeholder:text-gray-500 bg-transparent focus:outline-none focus:ring-2 focus:ring-accent"

    return (
        <section id="contact" className="min-h-screen py-16 px-6">
            <div className="max-w-6xl w-full mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-primary">Contact</h2>
                    <div className="mt-6 w-24 h-1 bg-gray-600 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="w-full h-full">
                        <div className="relative w-full h-full min-h-[420px] rounded-2xl border border-gray-700 bg-gray-900/40 overflow-hidden">
                            <Image
                                src="/profile_pic.jpg"
                                alt="Portrait photo"
                                fill
                                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 45vw, 100vw"
                                className="object-cover object-center"
                            />
                        </div>
                    </div>

                    <div className="w-full">
                        <h3 className="text-2xl font-bold text-primary mb-1">Open To Opportunities</h3>
                        <p className="text-secondary mb-8">Let&apos;s connect!</p>
                        
                        {state.succeeded ? (
                            <div className="rounded-lg border border-green-500/50 bg-green-500/10 p-6 text-center">
                                <h4 className="mb-2 text-xl font-semibold text-green-500">Message Sent!</h4>
                                <p className="text-secondary">Thank you for reaching out. I&apos;ll get back to you as soon as possible.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label htmlFor="name" className={labelClass}>Name</label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="Your name"
                                        required
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className={labelClass}>Email</label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        required
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className={labelClass}>Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={6}
                                        placeholder="Your message..."
                                        required
                                        className={`${inputClass} resize-y`}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={state.submitting}
                                    className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 font-semibold text-primary transition-colors hover:bg-accent/80 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {state.submitting ? "Sending..." : "Send Message"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}