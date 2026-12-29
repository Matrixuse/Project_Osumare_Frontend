export default function ActionButton({ href = '#home', children = 'Get started' }) {
    return (
        <a
          className="inline-flex min-h-14 min-w-56 items-center justify-center rounded-full bg-brand px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href={href}
        >
            {children}
        </a>
    )
}