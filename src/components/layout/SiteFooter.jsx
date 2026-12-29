import { Mail, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaPinterestP, FaTwitter, FaWhatsapp, FaYoutube, } from 'react-icons/fa';

const menuLinks = ['Home', 'About', 'Service', 'Work', 'Blog', 'Career'];

export default function SiteFooter() {
    return (
        <footer className='px-5 pb-5 pt-14 sm:px-8 sm:pt-16'>
            <div className='mx-auto grid max-w-[1280px] gap-10 rounded-[32px] bg-[#e8f2ff] px-7 py-10 sm:grid-cols-2 sm:px-12 lg:grid-cols-[1.5fr_0.6fr_0.8fr] lg:gap-16'>
                <div>
                    <a href='#home' aria-label='Osumare home'>
                        <img 
                          src='/images/brand-logo.png'
                          alt='Osumare, Converge, Collaborate & Change...'
                          width="190"
                          height="105"
                          loading='lazy'
                          className='h-[74px] w-[134px] object-contain'
                        />
                    </a>
                    <p className='mt-5 max-w-sm text-sm leading-relaxed text-copy'>
                        The best digital marketing agency in Pune with a proven track record of consistently
                        delivering quality services.
                    </p>
                    <h2 className='mt-7 text-lg font-bold text-ink'>Address</h2>
                    <address className='mt-2 max-w-xs text-sm not-italic leading-relaxed text-copy'>
                        Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi, Pune-14, Maharashtra, India.
                    </address>
                    <h2 className='mt-6 text-lg font-bold text-ink'>Contacts</h2>
                    <a className='mt-3 flex items-center gap-3 text-sm text-copy hover:text-brand' href='mailto:hello@osumare.in'>
                        <Mail aria-hidden="true" size={18} /> hello@osumare.in
                    </a>
                    <a className='mt-3 flex items-center gap-3 text-sm text-copy hover:text-brand' href='tel:+918459876226'>
                        <Phone aria-hidden="true" size={18} /> +91 8459 8762 26
                    </a>
                </div>
                <nav aria-label="Footer menu">
                    <h2 className='text-xl font-bold text-ink'>Menu</h2>
                    <ul className='mt-5 space-y-3'>
                        {menuLinks.map((item) => (
                            <li key={item}>
                                <a href={item === 'Home' ? '#home' : item === 'Services' ? '#services' : '#home'} className='text-sm text-copy hover:text-brand'>
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div>
                    <h2 className='text-xl font-bold text-ink'>Social</h2>
                    <div className='mt-5 flex max-w-[250px] flex-wrap gap-3'>
                        {[
                            { label: 'X', Icon: FaTwitter },
                            { label: 'Facebook', Icon: FaFacebookF },
                            { label: 'YouTube', Icon: FaYoutube },
                            { label: 'Pinterest', Icon: FaPinterestP },
                            { label: 'WhattsApp', Icon: FaWhatsapp },
                            { label: 'Instagram', Icon: FaInstagram },
                        ].map(({ label, Icon }) => (
                            <a key={label}
                               aria-label={label}
                               className='flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-brand hover:text-white'
                            >
                                <Icon aria-hidden="true" size={19} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <p className='mx-auto mt-6 text-center text-sm text-ink'>© 2023 Osumare. All rights reserved.</p>
        </footer>
    );
}