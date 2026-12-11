import { Cog, Car, ArrowLeft } from 'lucide-react';
import { gearboxTypes, siteConfig } from '../data/siteData';

const PHONE_URL = `tel:${siteConfig.phone}`;

export default function GearboxTypes() {
    return (
        <section
            id="gearbox-types"
            aria-labelledby="gearbox-types-heading"
            className="section-padding section-alt"
        >
            <div className="container">
                {/* هدر بخش */}
                <div className="text-center mb-5" data-aos="fade-up">
                    <span className="hero-badge mb-3">
                        <Cog size={16} aria-hidden="true" />
                        <span>تخصص تفکیک‌شده برای هر سیستم انتقال قدرت</span>
                    </span>
                    <h2 id="gearbox-types-heading" className="section-title mb-3">
                        تعمیر انواع <span className="text-accent">گیربکس اتوماتیک</span>
                    </h2>
                    <p className="section-subtitle mx-auto mb-0">
                        ساختار و روش تعمیر همه گیربکس‌ها یکسان نیست. نوع گیربکس، سیستم کنترل، روغن و قطعات داخلی هر خودرو باید متناسب با همان سیستم بررسی شود.
                    </p>
                </div>

                {/* کارت‌های ۴ نوع گیربکس */}
                <div className="row g-3 g-md-4">
                    {gearboxTypes.map((item, idx) => (
                        <div
                            key={item.id}
                            className="col-12 col-sm-6 col-xl-3"
                            data-aos="fade-up"
                            data-aos-delay={idx * 90}
                        >
                            <article className="surface-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
                                <div>
                                    <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                                        <span className="gearbox-code" lang="en">
                                            {item.code}
                                        </span>
                                        <span className="badge rounded-pill text-bg-dark border border-secondary text-muted-custom fw-normal px-2 py-1">
                                            {item.badge}
                                        </span>
                                    </div>

                                    <h3 className="h5 fw-bold text-white mb-2">{item.title}</h3>
                                    <p className="small text-muted-custom lh-lg mb-3">{item.desc}</p>
                                </div>

                                {/* لیست خودروهای نمونه */}
                                <div className="pt-3 border-top border-secondary border-opacity-25">
                                    <div className="d-flex align-items-start gap-2 small text-light opacity-75">
                                        <Car size={16} className="text-accent flex-shrink-0 mt-1" aria-hidden="true" />
                                        <span>{item.cars}</span>
                                    </div>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>

                {/* فراخوان پایین بخش */}
                <div
                    className="surface-card p-3 p-md-4 mt-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
                    data-aos="fade-up"
                >
                    <div>
                        <h3 className="h6 fw-bold text-white mb-1">
                            مطمئن نیستید نوع گیربکس خودروی شما چیست؟
                        </h3>
                        <p className="small text-muted-custom mb-0">
                            نام خودرو و مدل آن را به کارشناسان ما بگویید تا راهنمایی و عیب‌یابی اولیه رایگان انجام شود.
                        </p>
                    </div>
                    <a
                        href={PHONE_URL}
                        aria-label={`مشاوره تلفنی رایگان با شماره ${siteConfig.phoneDisplay}`}
                        className="btn btn-outline-accent d-inline-flex align-items-center justify-content-center gap-2 flex-shrink-0"
                    >
                        <span>مشاوره تلفنی رایگان</span>
                        <ArrowLeft size={16} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}