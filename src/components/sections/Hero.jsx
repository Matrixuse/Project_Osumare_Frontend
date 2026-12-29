import ActionButton from "../common/ActionButton";

export default function Hero() {
    return (
        <section id="home" className="hero-surface relative isolate overflow-visible bg-white px-5 pt-28 text-center text-ink sm:px-8 sm:pt-36">
            <div className="relative z-[1] mx-auto max-w-5xl">
                <h1 className="text-3xl font-normal leading-[1.35] text-ink sm:text-5xl">
                    Elevate <strong className="font-bold text-brand">Real Estate Success</strong> with
                    <br className="hidden md:block" /> Osumare&apos;s Digital Expertise
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-copy sm:text-2xl">
                    Tailored Solutions for Thriving in the Digital Real Estate Landscape
                </p>
                <div className="mt-8">
                    <ActionButton />
                </div>
            </div>
            <img 
              src="/images/hero-house.png" 
              alt="A home with a We need marketing sign"
              width="850"
              height="590"
              fetchPriority="high"
              className="relative z-[1] mx-auto mt-16 block h-auto w-full max-w-[850px]"
            />
        </section>
    )
}