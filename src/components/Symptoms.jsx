import { AlertTriangle, MessageCircle, PhoneCall, ShieldAlert } from 'lucide-react';
import { gearboxSymptoms, siteConfig } from '../data/siteData';

export default function Symptoms() {
    const buildWhatsappUrl = (symptomTitle) => {
        const text = encodeURIComponent(
            `سلام، خودروی من مشکل «${symptomTitle}» دارد. برای مشاوره و عیب‌یابی تماس می‌گیرم.`
        );
        return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
    };

    return (
        <section id="symptoms" className="section-padding section-alt">
            <div className="container">
                {/* هدر بخش */}
                <div className="text-center mb-5" data-aos="fade-up">
                    <span className="hero-badge mb-3">
                        <AlertTriangle size={16} />
                        <span>پیشگیری از هزینه‌های سنگین تعمیر اساسی</span>
                    </span>
                    <h2 className="section-title mb-3">
                        علائم خرابی <span className="text-accent">گیربکس اتوماتیک</span>
                    </h2>
                    <p className="section-subtitle mx-auto mb-0">
                        بسیاری از خرابی‌های گیربکس در مراحل اولیه نشانه دارند. مراجعه زودهنگام می‌تواند از آسیب به قطعات اصلی و چند برابر شدن هزینه جلوگیری کند.
                    </p>
                </div>

                {/* گرید ریسپانسیو ۶ علامت */}
                <div className="row g-3 g-md-4">
                    {gearboxSymptoms.map((item, idx) => (
                        <div
                            key={item.id}
                            className="col-12 col-md-6 col-lg-4"
                            data-aos="fade-up"
                            data-aos-delay={(idx % 3) * 80}
                        >
                            <div className="surface-card symptom-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
                                <div>
                                    <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                                        <span className="symptom-num">{item.id}</span>
                                        <span className="badge rounded-pill bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 fw-normal px-2 py-1">
                                            {item.severity}
                                        </span>
                                    </div>

                                    <h3 className="h5 fw-bold text-white mb-2">{item.title}</h3>
                                    <p className="small text-muted-custom lh-lg mb-3">{item.desc}</p>
                                </div>

                                <div className="pt-3 border-top border-secondary border-opacity-25">
                                    <a
                                        href={buildWhatsappUrl(item.title)}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="symptom-wa-link d-inline-flex align-items-center gap-2"
                                    >
                                        <MessageCircle size={16} />
                                        <span>مشاوره فوری برای این علامت در واتساپ</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* بنر هشدار: با علائم جدی رانندگی نکنید */}
                <div
                    className="warning-banner p-3 p-md-4 p-lg-5 mt-5"
                    data-aos="fade-up"
                >
                    <div className="row align-items-center g-4">
                        <div className="col-lg-8">
                            <div className="d-flex align-items-start gap-3">
                                <div
                                    className="rounded-3 bg-danger bg-opacity-25 text-danger d-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ width: 52, height: 52 }}
                                >
                                    <ShieldAlert size={28} />
                                </div>
                                <div>
                                    <h3 className="h4 fw-bold text-white mb-2">
                                        با علائم جدی گیربکس رانندگی نکنید!
                                    </h3>
                                    <p className="small text-light opacity-75 lh-lg mb-0">
                                        ادامه رانندگی با تقه شدید، لغزش دنده، تأخیر در حرکت D/R، نشتی روغن یا ورود به حالت اضطراری می‌تواند آسیب را چند برابر کند. پیش از حرکت تماس بگیرید تا راهنمایی شوید و در صورت نیاز از <strong>خودروبر رایگان</strong> استفاده کنید.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 d-flex flex-column flex-sm-row flex-lg-column gap-2">
                            <a
                                href={`tel:${siteConfig.phone}`}
                                className="btn btn-danger fw-bold py-2 py-md-3 d-flex align-items-center justify-content-center gap-2"
                            >
                                <PhoneCall size={18} />
                                <span>تماس فوری با کارشناس</span>
                            </a>
                            <a
                                href={`https://wa.me/${siteConfig.whatsapp}`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-outline-light py-2 d-flex align-items-center justify-content-center gap-2"
                            >
                                <MessageCircle size={18} />
                                <span>ارسال پیام در واتساپ</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}