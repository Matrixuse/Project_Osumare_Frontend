export default function SectionHeading({ title, subtitle, className = '' }) {
    return (
        <div className={`mx-auto mb-12 max-w-4xl text-center ${className}`}>
            <h2 className="text-2xl font-bold leading-tight text-ink sm:text-3xl">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-4 text-base leading-relaxed text-copy sm:text-xl">
                    {subtitle}
                </p>
            )}
        </div>
    )
}