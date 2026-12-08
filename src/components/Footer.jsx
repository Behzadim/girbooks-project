import { Wrench, Phone, MessageCircle, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteData';

function InstagramIcon({ size = 16 }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    );
}

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <>
            <footer className="site-footer pt-5 pb-4">
                <div className="container">
                    <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
                        {/* معرفی برند */}
                        <div className="col-12 col-lg-5">
                            <a
                                href="#home"
                                className="d-inline-flex align-items-center gap-2 text-decoration-none text-white fw-bold mb-3"
                            >
                                <span className="icon-box" style={{ width: 42, height: 42 }}>
                                    <Wrench size={20} />
                                </span>
                                <div className="d-flex flex-column lh-1">
                                    <span className="fs-5">{siteConfig.brandName}</span>
                                    <small className="text-muted-custom" style={{ fontSize: '0.72rem' }}>
                                        {siteConfig.brandTagline}
                                    </small>
                                </div>
                            </a>
                            <p className="small text-muted-custom lh-lg mb-3" style={{ maxWidth: 420 }}>
                                تعمیر تخصصی تمامی گیربکس‌های ایرانی و خارجی (CVT، DCT، AT)، خدمات دوره‌ای تعویض روغن، فیلتر و سردکن، تعمیر ساعت گیربکس و شیفتر و فروش قطعات اورجینال {siteConfig.motto}.
                            </p>
                            <div className="d-flex gap-2">
                                <a
                                    href={siteConfig.instagram}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="اینستاگرام"
                                    className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-2"
                                >
                                    <InstagramIcon size={16} />
                                    <span>اینستاگرام</span>
                                </a>
                                <a
                                    href={`https://wa.me/${siteConfig.whatsapp}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="واتساپ"
                                    className="btn btn-outline-success btn-sm d-inline-flex align-items-center gap-2"
                                >
                                    <MessageCircle size={16} />
                                    <span>واتساپ</span>
                                </a>
                            </div>
                        </div>

                        {/* لینک‌های سریع */}
                        <div className="col-6 col-md-4 col-lg-3">
                            <h3 className="h6 fw-bold text-white mb-3">دسترسی سریع</h3>
                            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                                <li><a href="#home" className="footer-link">صفحه نخست</a></li>
                                <li><a href="#services" className="footer-link">خدمات و قطعات اورجینال</a></li>
                                <li><a href="#gearbox-types" className="footer-link">انواع گیربکس اتوماتیک</a></li>
                                <li><a href="#process" className="footer-link">مراحل عیب‌یابی و تعمیر</a></li>
                                <li><a href="#symptoms" className="footer-link">علائم خرابی گیربکس</a></li>
                                <li><a href="#faq" className="footer-link">سوالات متداول</a></li>
                                <li><a href="#contact" className="footer-link">پذیرش آنلاین</a></li>
                            </ul>
                        </div>

                        {/* اطلاعات تماس */}
                        <div className="col-6 col-md-8 col-lg-4">
                            <h3 className="h6 fw-bold text-white mb-3">ارتباط با کلینیک</h3>
                            <ul className="list-unstyled d-flex flex-column gap-3 small text-muted-custom mb-0">
                                <li className="d-flex align-items-start gap-2">
                                    <MapPin size={17} className="text-accent flex-shrink-0 mt-1" />
                                    <span>{siteConfig.address}</span>
                                </li>
                                <li className="d-flex align-items-start gap-2">
                                    <Phone size={17} className="text-accent flex-shrink-0 mt-1" />
                                    <div className="d-flex flex-column gap-1">
                                        <a
                                            href={`tel:${siteConfig.phone}`}
                                            className="text-light text-decoration-none fw-bold"
                                            dir="ltr"
                                        >
                                            {siteConfig.phoneDisplay}
                                        </a>
                                        <a
                                            href={`tel:${siteConfig.phone2}`}
                                            className="text-light text-decoration-none fw-bold"
                                            dir="ltr"
                                        >
                                            {siteConfig.phone2Display}
                                        </a>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-3 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 small text-muted-custom">
                        <span>© {currentYear} {siteConfig.brandName} — تمامی حقوق محفوظ است.</span>
                        <span>{siteConfig.motto}</span>
                    </div>
                </div>
            </footer>

            {/* دکمه شناور واتساپ روی دسکتاپ */}
            <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="floating-wa-desktop d-none d-lg-inline-flex align-items-center gap-2"
            >
                <MessageCircle size={20} />
                <span>مشاوره در واتساپ</span>
            </a>

            {/* نوار تماس و واتساپ ثابت پایین صفحه مخصوص موبایل و تبلت */}
            <div className="mobile-sticky-bar d-lg-none">
                <div className="row g-2">
                    <div className="col-6">
                        <a
                            href={`tel:${siteConfig.phone}`}
                            className="btn btn-accent w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-bold"
                        >
                            <Phone size={17} />
                            <span>تماس مستقیم</span>
                        </a>
                    </div>
                    <div className="col-6">
                        <a
                            href={`https://wa.me/${siteConfig.whatsapp}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-success w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-bold"
                        >
                            <MessageCircle size={17} />
                            <span>واتساپ</span>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}