import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, X } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { testimonial } from "../../data/content";

export default function testimonials() {
    const [videoOpen, setVideoOpen] = useState(false);

    return (
        <section className="px-5 py-20 sm:px-8 sm:py-24">
            <div className="mx-auto max-w-[1120px]">
                <SectionHeading
                  title="What Our Pharma Partners Say"
                  subtitle="Driving Transformations, One Brand at a Time"
                  className="mb-12"
                />
                <article className="grid items-center gap-8 rounded-2xl bg-white p-5 shadow-[0_12px_42px_rgba(9,24,44,0.12)] sm:p-8 lg:grid-cols-[1.15fr_0.85fr]">
                    <div className="relative overflow-hidden rounded-2xl bg-[#9ba4b8]">
                        <img 
                          src="/images/testimonial-poster.png"
                          alt={`${testimonial.name} in a testimonial video preview`}
                          width="610"
                          height="610"
                          loading="lazy"
                          className="aspect-[1.08] h-full w-full object-cover"
                        />
                        <button 
                          type="button" 
                          aria-label="Open testimonial video information"
                          onClick={() => setVideoOpen(true)}
                          className="absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand"
                        >
                            <span className="sr-only">Open testimonial video</span>
                        </button>
                    </div>
                    <div className="py-4 lg:py-8">
                        <div className="flex items-center gap-4">
                            <img
                              src="/images/tabiskhan.jpg"
                              alt=""
                              width="80"
                              height="80"
                              loading="lazy"
                              className="h-16 w-16 rounded-full object-cover object-top sm:h-20 sm:w-20"
                            />
                            <p className="font-bold text-ink">{testimonial.name}</p>
                            <Quote aria-hidden="true" className="ml-auto text-brand" size={48} fill="currentColor" />
                        </div>
                        <blockquote className="mt-6 text-xl leading-relaxed text-ink sm:text-2xl">
                            {testimonial.quote}
                        </blockquote>
                    </div>
                </article>
                <div className="mt-8 flex justify-center gap-6">
                    <button
                      type="button"
                      disabled
                      aria-label="Previous testimonial"
                      title="Only one testimonial is included in the supplied design"
                      className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand text-brand disabled:cursor-not-allowed"
                    >
                        <ChevronLeft aria-hidden="true" size={28} />
                    </button>
                    <button
                      type="button"
                      disabled
                      aria-label="Next testimonial"
                      title="Only one testimonial is included in the supplied design"
                      className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand text-brand disabled:cursor-not-allowed"
                    >
                        <ChevronRight aria-hidden="true" size={28} />
                    </button>
                </div>
            </div>
        </section>
    );
}