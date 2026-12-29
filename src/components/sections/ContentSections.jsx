import { Award, BarChart3, FileText, Handshake, Image, LayoutTemplate, Lightbulb, Monitor, MousePointer2, MousePointerClick, Share2, ShieldCheck, Smartphone, Sparkles, TrendingUp, Video, Zap, Target, PanelsTopLeft, Building2 } from 'lucide-react'
import ActionButton from '../common/ActionButton.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import { conversionsFeatures, expertiseStories, landscapeInsights, services } from '../../data/content'

const serviceIcons = {
    chart: BarChart3,
    pointer: MousePointer2,
    share: Share2,
    file: FileText,
    monitor: Monitor,
    trending: TrendingUp,
    lightbulb: Lightbulb,
    video: Video,
};

const insightIcons = {
    sparkles: Sparkles,
    zap: Zap,
    shield: ShieldCheck,
    image: Image,
};

const featureIcons = {
    mouse: MousePointerClick,
    layout: LayoutTemplate,
    handshake: Handshake,
    smartphone: Smartphone,
};

const storyIcons = {
    target: Target,
    browser: PanelsTopLeft,
    building: Building2,
    award: Award,
};

function IconCircle({ icon: Icon, size = 23 }) {
    return (
        <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f3f4f6] text-brand'>
            <Icon aria-hidden="true" size={size} strokeWidth={2.2} />
        </span>
    );
}

export function DigitalMastery() {
    return (
        <section className='px-5 py-20 sm:px-8 sm:py-28'>
            <div className='mx-auto max-w-[1280px]'>
                <SectionHeading title="Real Estate-Focused Digital Mastery" className='mb-16' />
                <div className='grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12'>
                    <img 
                      src='/images/mastery-illustration.png'
                      alt='A person celebrating growth beside an upward arrow'
                      width="535"
                      height="430"
                      loading='lazy'
                      className='mx-auto h-auto w-full max-w-[535px]'
                    />
                    <div>
                        <h3 className='text-2xl font-bold leading-snug text-ink sm:text-3xl'>
                            Unlock the Potential of Digital Real Estate Excellence
                        </h3>
                        <p className='mt-5 text-base leading-[1.65] text-copy sm:text-xl'>
                            At Osumare, we understand that the real estate landscape demands a digital presence 
                            that aligns with the intricacies of property marketing. Our range of specialized 
                            services is meticulously designed to catapult your brand&apos;s success in the 
                            ever-evolving digital property market.
                        </p>
                        <div className='mt-8'>
                            <ActionButton />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function ServicesSection() {
    return (
        <section id='services' className='bg-[#f8f8f8] px-5 py-20 sm:px-8 sm:py-24'>
            <div className='mx-auto max-w-[1280px]'>
                <SectionHeading title="Our Service Offerings" subtitle="Strategies that Drive Property Market Excellence" />
                <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
                    {services.map((service) => {
                        const Icon = serviceIcons[service.icon];
                        return (
                            <article key={service.title} className='flex min-h-[225px] flex-col items-center rounded-lg bg-white px-5 py-6 text-center shadow-[0_8px_24px_rgba(9,24,44,0.06]'>
                                <IconCircle icon={Icon} />
                                <h3 className='mt-3 text-lg font-bold leading-snug text-ink'>{service.title}</h3>
                                <p className='mt-3 text-sm leading-[1.45] text-copy'>{service.description}</p>
                            </article>
                        );
                    })}
                </div>
                <div className='mt-12 text-center'>
                    <ActionButton />
                </div>
            </div>
        </section>
    );
}

export function DigitalLandscape() {
    return (
        <section className='px-5 py-20 sm:px-8 sm:py-28'>
            <div className='mx-auto max-w-[1280px]'>
                <SectionHeading
                  title="Navigating Real Estate's Digital Landscape"
                  subtitle="Insights for Real Estate Marketing Advantage"
                />
                <div className='grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]'>
                    <div className='grid gap-4'>
                        {landscapeInsights.map((item) => {
                            const Icon = insightIcons[item.icon];
                            return (
                                <article
                                  key={item.title}
                                  className='flex min-h-[120px] items-center gap-4 rounded-2xl border border-[#eeeeee] bg-white px-6 py-5 shadow-[0_8px_22px_rgba(9,24,44,0.045)]'
                                >
                                    <IconCircle icon={Icon} />
                                    <div>
                                        <h3 className='text-xl font-bold leading-tight text-ink'>{item.title}</h3>
                                        <p className='mt-2 text-base leading-relaxed text-copy'>{item.description}</p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                    <img
                      src='/images/landscape-illustration.png'
                      alt='A marketing expert presenting a real estate strategy'
                      width="560"
                      height="570"
                      loading='lazy'
                      className='mx-auto h-auto w-full max-w-[560px] rounded-3xl'
                    />
                </div>
            </div>
        </section>
    );
}

export function InquirySection() {
    return (
        <section className='px-5 py-20 sm:px-8 sm:py-24'>
            <div className='mx-auto max-w-[1280px]'>
                <SectionHeading
                  title="Driving Property Inquiries to Conversions"
                  subtitle="Streamlined Strategies for Real Estate Success"
                  className='mb-12'
                />
                <div className='grid items-center gap-10 lg:grid-cols-2 lg:gap-16'>
                    <img
                      src='/images/inquiries-illustration.png'
                      alt='A magnifying glass highlighting a property'
                      width="520"
                      height="560"
                      loading='lazy'
                      className='mx-auto h-auto w-full max-w-[520px]'
                    />
                    <div>
                        <h3 className='text-2xl font-bold leading-snug text-ink sm:text-3xl'>
                            Optimized Path to Property Purchase
                        </h3>
                        <p className='mt-5 text-base leading-[1.65] text-copy sm:text-xl'>
                            In the dynamic realm of real estate, the journey from a property inquiry to a
                            successful conversion demands a well-crafted approach. At Osumare, we specialize in 
                            guiding potential buyers through this journey seamlessly, maximizing
                            inquiries-turned-conversions with expert strategies.
                        </p>
                        <div className='mt-8'>
                            <ActionButton />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function ConversionFeatures() {
    return (
        <section className='px-5 py-16 sm:px-8 sm:py-20'>
            <div className='mx-auto max-w-[1280px]'>
                <SectionHeading title="Driving Property Inquiries to Conversions" className='mb-14' />
                <div className='grid gap-x-12 gap-y-14 md:grid-cols-2'>
                    {conversionsFeatures.map((feature) => {
                        const Icon = featureIcons[feature.icon];
                        return (
                            <article key={feature.title} className='flex flex-col items-center text-center'>
                                <div className='flex h-44 w-44 items-center justify-center rounded-full bg-[#f5f5f5] text-brand'>
                                    <Icon aria-hidden="true" size={72} strokeWidth={1.8} />
                                </div>
                                <h3 className='mt-7 text-xl font-bold leading-snug text-ink sm:text-2xl'>
                                    {feature.title}
                                </h3>
                                <p className='mt-4 max-w-xl text-base leading-relaxed text-copy sm:text-xl'>
                                    {feature.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export function ExpertiseSection() {
    return (
        <section className='px-5 py-20 sm:px-8 sm:py-24'>
            <div className='mx-auto max-w-[1120px]'>
                <SectionHeading title="Our Expertise in Action" className='mb-14' />
                <div className='grid gap-x-12 gap-y-14 sm:grid-cols-2'>
                    {expertiseStories.map((story) => {
                        const Icon = storyIcons[story.icon];
                        return (
                            <article key={story.title} className='flex flex-col items-center text-center'>
                                <div className='flex h-40 w-40 items-center justify-center rounded-full bg-[#f4f4f4] text-brand'>
                                    <Icon aria-hidden="true" size={70} strokeWidth={1.7} />
                                </div>
                                <h3 className='mt-7 text-xl font-bold leading-snug text-ink'>{story.title}</h3>
                                <p className='mt-4 max-w-lg text-base leading-relaxed text-copy sm:text-xl'>
                                    {story.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export function PeaceOfMind() {
    return (
        <section className='peace-surface px-5 py-20 text-center sm:px-8 sm:py-24'>
            <div className='mx-auto max-w-3xl'>
                <h2 className='text-2xl font-bold leading-tight text-ink sm:text-3xl'>Your Peace of Mind</h2>
                <p className='mt-5 text-base leading-relaxed text-copy sm:text-xl'>
                    Through our conversion-focused strategies, we ensure that property seekers are not just
                    visitors, but engaged prospects ready to make their next move in the real estate market
                </p>
                <div className='mt-8'>
                    <ActionButton />
                </div>
            </div>
        </section>
    );
}