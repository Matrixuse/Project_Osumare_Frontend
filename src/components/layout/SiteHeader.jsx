import { Menu } from 'lucide-react';

export default function SiteHeader() {
    return (
        <header className='relative z-10 bg-white'>
            <div className='mx-auto flex h-24 max-w-[1280px] items-center justify-between px-5 sm:px-8'>
                <a href='#home' aria-label="Osumare home">
                    <img src="/images/brand-logo.png" alt='Osumare, Converge, Collaborate & Change...'
                      width="190"
                      height="105"
                      fetchPriority='high'
                      className='h-[74px] w-[134px] object-contain sm:h-[88px] sm:w-[160px]'
                    />
                </a>
                <nav aria-label='Main navigation' className='hidden sm:block'>
                    <a href='#contact' className='inline-flex h-11 min-w-52 items-center justify-center rounded-full border border-ink px-7 text-sm font-semibold texxt-ink transition-colors hover:bg-ink hover:text-white'>
                        Contact us
                    </a>
                </nav>
                <a href='#contact' aria-label='Contact us' className='inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink text-ink sm:hidden'>
                    <Menu aria-hidden="true" size={19} />
                </a>
            </div>
        </header>
    );
}