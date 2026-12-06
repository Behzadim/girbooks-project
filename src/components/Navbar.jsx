import { Phone, Wrench, CalendarCheck } from 'lucide-react';
import { siteConfig } from '../data/siteData';

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg fixed-top custom-navbar py-3">
            <div className="container">
                {/* لوگو و نام برند */}
                <a className="navbar-brand d-flex align-items-center gap-2 fw-bold text-white" href="#home">
                    <span className="icon-box" style={{ width: 40, height: 40 }}>
                        <Wrench size={20} />
                    </span>
                    <div className="d-flex flex-column lh-1">
                        <span className="fs-5">{siteConfig.brandName}</span>
                        <small className="text-muted-custom" style={{ fontSize: '0.7rem' }}>
                            {siteConfig.brandTagline}
                        </small>
                    </div>
                </a>

                {/* دکمه همبرگری موبایل */}
                <button
                    className="navbar-toggler border-secondary"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNav"
                    aria-controls="mainNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* لینک‌های منو */}
                <div className="collapse navbar-collapse" id="mainNav">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
                        <li className="nav-item">
                            <a className="nav-link" href="#home">صفحه نخست</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#gearbox-types">انواع گیربکس</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#process">مراحل تعمیر</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#symptoms">علائم خرابی</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#faq">سوالات متداول</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#contact">تماس با ما</a>
                        </li>
                    </ul>

                    {/* دکمه‌های اقدام سریع */}
                    <div className="d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">
                        <a
                            href={`tel:${siteConfig.phone}`}
                            className="btn btn-outline-accent d-flex align-items-center justify-content-center gap-2 px-3"
                        >
                            <Phone size={17} />
                            <span dir="ltr">{siteConfig.phoneDisplay}</span>
                        </a>
                        <a
                            href="#contact"
                            className="btn btn-accent d-flex align-items-center justify-content-center gap-2 px-3"
                        >
                            <CalendarCheck size={17} />
                            <span>پذیرش آنلاین</span>
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}