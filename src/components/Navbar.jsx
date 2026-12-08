import { useState } from 'react';
import { Phone, Wrench, CalendarCheck, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteData';

const navLinks = [
    { label: 'صفحه نخست', href: '#home' },
    { label: 'خدمات و قطعات', href: '#services' },
    { label: 'انواع گیربکس', href: '#gearbox-types' },
    { label: 'علائم خرابی', href: '#symptoms' },
    { label: 'سوالات متداول', href: '#faq' },
    { label: 'تماس با ما', href: '#contact' },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar navbar-expand-xl fixed-top custom-navbar py-2 py-xl-3">
            <div className="container">
                {/* ردیف ثابت لوگو و دکمه همبرگری */}
                <div className="d-flex align-items-center justify-content-between w-100 w-xl-auto">
                    <a
                        className="navbar-brand d-flex align-items-center gap-2 fw-bold text-white m-0"
                        href="#home"
                        onClick={closeMenu}
                    >
                        <span className="icon-box brand-icon-box">
                            <Wrench size={19} />
                        </span>
                        <div className="d-flex flex-column lh-sm">
                            <span className="brand-title">{siteConfig.brandName}</span>
                            <small className="text-muted-custom brand-tagline">
                                {siteConfig.brandTagline}
                            </small>
                        </div>
                    </a>

                    <button
                        className="navbar-toggler custom-toggler d-xl-none"
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-expanded={menuOpen}
                        aria-label="باز و بسته کردن منو"
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {/* لینک‌ها و دکمه‌های تماس */}
                <div className={`collapse navbar-collapse ${menuOpen ? 'show mobile-nav-drawer' : ''}`}>
                    <ul className="navbar-nav mx-auto my-3 my-xl-0 gap-1 gap-xl-2">
                        {navLinks.map((item) => (
                            <li className="nav-item" key={item.href}>
                                <a
                                    className="nav-link text-nowrap px-2 py-2"
                                    href={item.href}
                                    onClick={closeMenu}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-xl-center gap-2 flex-shrink-0 pb-2 pb-xl-0">
                        <a
                            href={`tel:${siteConfig.phone}`}
                            className="btn btn-outline-accent btn-sm d-flex align-items-center justify-content-center gap-2 px-3 py-2 text-nowrap"
                            onClick={closeMenu}
                        >
                            <Phone size={16} />
                            <span dir="ltr">{siteConfig.phoneDisplay}</span>
                        </a>
                        <a
                            href="#contact"
                            className="btn btn-accent btn-sm d-flex align-items-center justify-content-center gap-2 px-3 py-2 text-nowrap"
                            onClick={closeMenu}
                        >
                            <CalendarCheck size={16} />
                            <span>پذیرش آنلاین</span>
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}