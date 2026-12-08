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

const iconMap = {
    shield: <ShieldCheck size={26} />,
    search: <SearchCheck size={26} />,
    package: <PackageCheck size={26} />,
};

export default function Hero() {
    return (
        <section id="home" className="hero-slider-wrapper">
            <Swiper
                dir="rtl"
                modules={[Autoplay, Navigation, Pagination]}
                loop={true}
                navigation={true}
                pagination={{ clickable: true }}
                autoplay={{
                    delay: 5500,
                    disableOnInteraction: false,
                }}
                className="hero-swiper"
            >
                {heroSlides.map((slide, index) => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="hero-slide-item py-5"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            {/* لایه تیره گرادینت برای خوانایی کامل متن روی عکس */}
                            <div className="hero-slide-overlay" />

                            {/* متن و دکمه‌های تبلیغاتی درون تصویر */}
                            <div className="container">
                                <div className="hero-slide-content">
                                    <div className="hero-badge mb-3">
                                        <ShieldCheck size={16} />
                                        <span>{slide.badge}</span>
                                    </div>

                                    {index === 0 ? (
                                        <h1 className="hero-slide-title mb-3">{slide.title}</h1>
                                    ) : (
                                        <h2 className="hero-slide-title mb-3">{slide.title}</h2>
                                    )}

                                    <p className="fs-6 text-light opacity-75 lh-lg mb-4">
                                        {slide.desc}
                                    </p>

                                    <div className="d-flex flex-column flex-sm-row flex-wrap gap-2 gap-sm-3">
                                        <a
                                            href={`tel:${siteConfig.phone}`}
                                            className="btn btn-accent btn-lg px-4 py-3 d-flex align-items-center justify-content-center gap-2"
                                        >
                                            <Phone size={20} />
                                            <span>{slide.primaryBtnText}</span>
                                        </a>
                                        <a
                                            href={slide.secondaryBtnHref}
                                            className="btn btn-outline-light btn-lg px-4 py-3 d-flex align-items-center justify-content-center gap-2"
                                        >
                                            <CalendarCheck size={20} />
                                            <span>{slide.secondaryBtnText}</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* ۳ کارت مزیت اصلی زیر اسلایدر */}
            <div className="container py-4">
                <div className="row g-3 g-md-4">
                    {heroHighlights.map((item, idx) => (
                        <div
                            key={item.id}
                            className="col-12 col-md-4"
                            data-aos="fade-up"
                            data-aos-delay={idx * 100}
                        >
                            <div className="surface-card p-3 p-md-4 h-100 d-flex align-items-start gap-3">
                                <div className="icon-box">{iconMap[item.icon]}</div>
                                <div>
                                    <h3 className="h5 fw-bold text-white mb-1">{item.title}</h3>
                                    <p className="small text-muted-custom mb-0">{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}