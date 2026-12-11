import {
    Phone,
    CalendarCheck,
    ShieldCheck,
    SearchCheck,
    PackageCheck,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { siteConfig, heroHighlights, heroSlides } from '../data/siteData';

const SWIPER_MODULES = [Autoplay, Navigation, Pagination];

const SWIPER_PAGINATION = { clickable: true };

const SWIPER_AUTOPLAY = {
    delay: 5500,
    disableOnInteraction: false,
};

const PHONE_URL = `tel:${siteConfig.phone}`;

const HIGHLIGHT_ICONS = {
    shield: ShieldCheck,
    search: SearchCheck,
    package: PackageCheck,
};

export default function Hero() {
    return (
        <section
            id="home"
            aria-labelledby="hero-main-heading"
            className="hero-slider-wrapper"
        >
            <Swiper
                dir="rtl"
                modules={SWIPER_MODULES}
                loop
                navigation
                pagination={SWIPER_PAGINATION}
                autoplay={SWIPER_AUTOPLAY}
                className="hero-swiper"
            >
                {heroSlides.map((slide, index) => {
                    const HeadingTag = index === 0 ? 'h1' : 'h2';

                    return (
                        <SwiperSlide key={slide.id}>
                            <div
                                className="hero-slide-item py-5"
                                style={{ backgroundImage: `url(${slide.image})` }}
                            >
                                {/* لایه تیره گرادینت برای خوانایی کامل متن روی عکس */}
                                <div className="hero-slide-overlay" aria-hidden="true" />

                                {/* متن و دکمه‌های تبلیغاتی درون تصویر */}
                                <div className="container">
                                    <div className="hero-slide-content">
                                        <div className="hero-badge mb-3">
                                            <ShieldCheck size={16} aria-hidden="true" />
                                            <span>{slide.badge}</span>
                                        </div>

                                        <HeadingTag
                                            id={index === 0 ? 'hero-main-heading' : undefined}
                                            className="hero-slide-title mb-3"
                                        >
                                            {slide.title}
                                        </HeadingTag>

                                        <p className="fs-6 text-light opacity-75 lh-lg mb-4">
                                            {slide.desc}
                                        </p>

                                        <div className="d-flex flex-column flex-sm-row flex-wrap gap-2 gap-sm-3">
                                            <a
                                                href={PHONE_URL}
                                                aria-label={`${slide.primaryBtnText} - شماره ${siteConfig.phoneDisplay}`}
                                                className="btn btn-accent btn-lg px-4 py-3 d-flex align-items-center justify-content-center gap-2"
                                            >
                                                <Phone size={20} aria-hidden="true" />
                                                <span>{slide.primaryBtnText}</span>
                                            </a>
                                            <a
                                                href={slide.secondaryBtnHref}
                                                className="btn btn-outline-light btn-lg px-4 py-3 d-flex align-items-center justify-content-center gap-2"
                                            >
                                                <CalendarCheck size={20} aria-hidden="true" />
                                                <span>{slide.secondaryBtnText}</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>

            {/* ۳ کارت مزیت اصلی زیر اسلایدر */}
            <div className="container py-4">
                <div className="row g-3 g-md-4">
                    {heroHighlights.map((item, idx) => {
                        const IconComponent = HIGHLIGHT_ICONS[item.icon];

                        return (
                            <div
                                key={item.id}
                                className="col-12 col-md-4"
                                data-aos="fade-up"
                                data-aos-delay={idx * 100}
                            >
                                <article className="surface-card p-3 p-md-4 h-100 d-flex align-items-start gap-3">
                                    <div className="icon-box" aria-hidden="true">
                                        {IconComponent && <IconComponent size={26} />}
                                    </div>
                                    <div>
                                        <h3 className="h5 fw-bold text-white mb-1">{item.title}</h3>
                                        <p className="small text-muted-custom mb-0">{item.desc}</p>
                                    </div>
                                </article>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}