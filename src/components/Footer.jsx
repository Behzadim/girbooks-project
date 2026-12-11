import { Wrench, Phone, MessageCircle, MapPin, Send } from 'lucide-react';
import { siteConfig } from '../data/siteData';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { href: '#home', label: 'صفحه نخست' },
  { href: '#services', label: 'خدمات و قطعات اورجینال' },
  { href: '#gearbox-types', label: 'انواع گیربکس اتوماتیک' },
  { href: '#process', label: 'مراحل عیب‌یابی و تعمیر' },
  { href: '#symptoms', label: 'علائم خرابی گیربکس' },
  { href: '#faq', label: 'سوالات متداول' },
  { href: '#contact', label: 'پذیرش آنلاین' },
];

const WHATSAPP_URL = `https://wa.me/${siteConfig.whatsapp}`;
const TELEGRAM_URL = `https://t.me/${siteConfig.telegram}`;
const PHONE_URL = `tel:${siteConfig.phone}`;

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
      aria-hidden="true"
      focusable="false"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      <footer className="site-footer pt-5 pb-4">
        <div className="container">
          <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
            <div className="col-12 col-lg-5">
              <a
                href="#home"
                aria-label={`بازگشت به ابتدای صفحه ${siteConfig.brandName}`}
                className="d-inline-flex align-items-center gap-2 text-decoration-none text-white fw-bold mb-3"
              >
                <span className="icon-box" style={{ width: 42, height: 42 }} aria-hidden="true">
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
              <div className="d-flex flex-wrap gap-2">
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="صفحه اینستاگرام کلینیک"
                  className="btn btn-instagram btn-sm d-inline-flex align-items-center gap-2"
                >
                  <InstagramIcon size={16} />
                  <span>اینستاگرام</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ارتباط در واتساپ"
                  className="btn btn-outline-success btn-sm d-inline-flex align-items-center gap-2"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>واتساپ</span>
                </a>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ارتباط در تلگرام"
                  className="btn btn-outline-telegram btn-sm d-inline-flex align-items-center gap-2"
                >
                  <Send size={15} aria-hidden="true" />
                  <span>تلگرام</span>
                </a>
              </div>
            </div>

            <div className="col-6 col-md-4 col-lg-3">
              <h3 className="h6 fw-bold text-white mb-3">دسترسی سریع</h3>
              <nav aria-label="دسترسی سریع">
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {QUICK_LINKS.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="footer-link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="col-6 col-md-8 col-lg-4">
              <h3 className="h6 fw-bold text-white mb-3">ارتباط با کلینیک</h3>
              <ul className="list-unstyled d-flex flex-column gap-3 small text-muted-custom mb-0">
                <li className="d-flex align-items-start gap-2">
                  <MapPin size={17} className="text-accent flex-shrink-0 mt-1" aria-hidden="true" />
                  <address className="mb-0 fst-normal">{siteConfig.address}</address>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <Phone size={17} className="text-accent flex-shrink-0 mt-1" aria-hidden="true" />
                  <div className="d-flex flex-column gap-1">
                    <a
                      href={PHONE_URL}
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
            <span>© {CURRENT_YEAR} {siteConfig.brandName} — تمامی حقوق محفوظ است.</span>
            <span>{siteConfig.motto}</span>
          </div>
        </div>
      </footer>

      {/* دکمه‌های شناور واتساپ، تلگرام و اینستاگرام بغل هم روی دسکتاپ */}
      <div className="floating-contact-desktop d-none d-lg-flex">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="گفت‌وگوی مستقیم در واتساپ"
          className="floating-btn-wa d-inline-flex align-items-center justify-content-center gap-2"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>واتساپ</span>
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="گفت‌وگوی مستقیم در تلگرام"
          className="floating-btn-tg d-inline-flex align-items-center justify-content-center gap-2"
        >
          <Send size={17} aria-hidden="true" />
          <span>تلگرام</span>
        </a>
        <a
          href={siteConfig.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="مشاهده صفحه اینستاگرام"
          className="floating-btn-ig d-inline-flex align-items-center justify-content-center gap-2"
        >
          <InstagramIcon size={17} />
          <span>اینستاگرام</span>
        </a>
      </div>

      {/* نوار پایین صفحه مخصوص موبایل: تماس، واتساپ، تلگرام و اینستاگرام */}
      <div className="mobile-sticky-bar d-lg-none">
        <div className="row g-1">
          <div className="col-3">
            <a
              href={PHONE_URL}
              aria-label={`تماس مستقیم با شماره ${siteConfig.phoneDisplay}`}
              className="btn btn-accent mobile-sticky-btn w-100 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-1 fw-bold"
            >
              <Phone size={15} aria-hidden="true" />
              <span>تماس</span>
            </a>
          </div>
          <div className="col-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ارسال پیام در واتساپ"
              className="btn btn-success mobile-sticky-btn w-100 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-1 fw-bold"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>واتساپ</span>
            </a>
          </div>
          <div className="col-3">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ارسال پیام در تلگرام"
              className="btn btn-telegram mobile-sticky-btn w-100 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-1"
            >
              <Send size={15} aria-hidden="true" />
              <span>تلگرام</span>
            </a>
          </div>
          <div className="col-3">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="صفحه اینستاگرام کلینیک"
              className="btn btn-instagram mobile-sticky-btn w-100 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-1"
            >
              <InstagramIcon size={15} />
              <span>اینستا</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}