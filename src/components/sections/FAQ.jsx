import { useState } from "react";
import { ChevronDown } from 'lucide-react'
import SectionHeading from "../common/SectionHeading";
import { faqs } from '../../data/content.js'

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(2);

    return (
        <section className="bg-[#fafafa] px-5 py-20 sm:px-8 sm:py-24">
            <div className="mx-auto max-w-[800px]">
                <SectionHeading
                  title="Frequently Asked Questions"
                  subtitle="Pinpoint your audience with precision, ensuring your marketing efforts react those most likely to engage with your brand."
                  className="mb-14"
                />
                <div className="overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(9, 24, 44, 0.12)]">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        const answerId = `faq-answer-${index}`;

                        return (
                            <article key={`${faq.question}-${index}`} className="border-b border-[#e7e7e7] last:border-0">
                                <h3>
                                    <button 
                                      type="button" 
                                      aria-expanded={isOpen} 
                                      aria-controls={answerId}
                                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                      className={`flex min-h-16 w-full items-center justify-between gap-5 px-6 text-left text-base font-semibold transition-colors ${isOpen ? 'bg-brand text-white' : 'bg-white text-ink hover:bg-[#f4f8ff]'}`}
                                    >
                                        <span>{faq.question}</span>
                                        <ChevronDown aria-hidden="true" size={20} className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                </h3>
                                {isOpen && (
                                    <div id={answerId} className="px-6 py-6 text-sm leading-[1.6] text-[#6d7480] sm:text-base">
                                        {faq.answer}
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}