import { useState } from "react";
import SectionHeading from "../common/SectionHeading.jsx";

export default function ContactForm() {
    const[submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
        event.currentTarget.reset();
    }

    return (
        <section id="contact" className="contact-surface px-5 py-20 sm:px-8 sm:py-24">
            <div className="mx-auto max-w-[920px]">
                <SectionHeading
                  title="Connect with Our Digital Marketing Experts"
                  subtitle={<>React Out for Tailored Strategies and Result-Driven Solutions. <br /> Let&apos;s Elevate Your Online Presence Together</>}
                  className="mb-12"
                />
                <form
                  onSubmit={handleSubmit}
                  className="grid gap-x-8 gap-y-5 rounded-2xl bg-white p-6 shadow-[0_10px_36px_rgba(9,24,44,0.08)] sm:grid-cols-2 sm:p-10"
                >
                    <div className="space-y-5">
                        <label className="block text-sm font-semibold text-[#1d281d]">
                            Name
                            <input name="name" type="text" required placeholder="Enter your name" className="form-control mt-2" />
                        </label>
                        <label className="block text-sm font-semibold text-[#1d281d]">
                            Phone
                            <input name="phone" type="tel" required placeholder="Enter your Number" className="form-control mt-2" />
                        </label>
                        <label className="block text-sm font-semibold text-[#1d281d]">
                            Email
                            <input name="email" type="email" required placeholder="Enter your Email" className="form-control mt-2" />
                        </label>
                    </div>
                    <label className="block text-sm font-semibold text-[#1d281d]">
                        Message
                        <textarea name="message" required placeholder="Enter your Message" className="form-control mt-2 min-h-[218px] resize-y" />
                    </label>
                    <div className="sm:col-span-2 sm:text-center">
                        <button type="submit" className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-brand px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:w-[410px]">
                            Get Started
                        </button>
                        <p className="mt-3 min-h-6 text-sm text-ink" aria-live="polite">
                            {submitted ? 'Thank you for reaching out.' : '' }
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
}