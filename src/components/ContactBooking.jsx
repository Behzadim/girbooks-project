import { useState } from 'react';
import {
    CalendarCheck,
    MapPin,
    Clock,
    Phone,
    MessageCircle,
    Navigation,
    Send,
    CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../data/siteData';

const symptomOptions = [
    "خدمات دوره‌ای (تعویض روغن، فیلتر و سردکن)",
    "تعمیر تخصصی ساعت گیربکس",
    "تعمیر تخصصی شیفتر دنده",
    "استعلام و خرید قطعات اورجینال گیربکس",
    "تقه زدن هنگام تعویض دنده",
    "تأخیر در حرکت D یا R / گاز هرز خوردن",
    "گیر کردن روی یک دنده / روشن شدن چراغ چک",
    "سایر موارد / نیاز به مشاوره",
];

export default function ContactBooking() {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        carModel: '',
        symptom: symptomOptions[0],
        notes: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const message = [
            `سلام، درخواست پذیرش / استعلام از سایت ${siteConfig.brandName}:`,
            `نام: ${form.name}`,
            `شماره تماس: ${form.phone}`,
            `مدل خودرو: ${form.carModel}`,
            `موضوع درخواست: ${form.symptom}`,
            form.notes ? `توضیحات: ${form.notes}` : null,
        ]
            .filter(Boolean)
            .join('\n');

        const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        setSubmitted(true);
    };

    return (
        <section id="contact" className="section-padding">
            <div className="container">
                {/* هدر بخش */}
                <div className="text-center mb-5" data-aos="fade-up">
                    <span className="hero-badge mb-3">
                        <CalendarCheck size={16} />
                        <span>نوبت‌دهی سریع و استعلام قطعات</span>
                    </span>
                    <h2 className="section-title mb-3">
                        پذیرش آنلاین و <span className="text-accent">تماس با ما</span>
                    </h2>
                    <p className="section-subtitle mx-auto mb-0">
                        مشخصات خودرو و نوع خدمت یا قطعه موردنیاز را ثبت کنید تا مستقیماً در واتساپ با کارشناس فنی هماهنگ شوید یا به‌صورت تلفنی تماس بگیرید.
                    </p>
                </div>

                <div className="row g-4 align-items-stretch">
                    {/* ستون فرم پذیرش آنلاین */}
                    <div className="col-12 col-lg-7" data-aos="fade-up">
                        <div className="surface-card p-3 p-md-4 p-lg-5 h-100">
                            <h3 className="h4 fw-bold text-white mb-2">فرم درخواست پذیرش و مشاوره</h3>
                            <p className="small text-muted-custom mb-4">
                                پس از ثبت فرم، جزئیات خودرو به‌صورت آماده به واتساپ کلینیک ارسال می‌شود.
                            </p>

                            <form onSubmit={handleSubmit} className="row g-3">
                                <div className="col-12 col-sm-6">
                                    <label htmlFor="name" className="form-label small text-light">
                                        نام و نام خانوادگی *
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        value={form.name}
                                        onChange={handleChange}
                                        className="form-control custom-input"
                                        placeholder="مثلاً: علی محمدی"
                                    />
                                </div>

                                <div className="col-12 col-sm-6">
                                    <label htmlFor="phone" className="form-label small text-light">
                                        شماره تماس *
                                    </label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        dir="ltr"
                                        required
                                        value={form.phone}
                                        onChange={handleChange}
                                        className="form-control custom-input text-end"
                                        placeholder="0915xxxxxxx"
                                    />
                                </div>

                                <div className="col-12 col-sm-6">
                                    <label htmlFor="carModel" className="form-label small text-light">
                                        مدل خودرو و سال ساخت *
                                    </label>
                                    <input
                                        id="carModel"
                                        name="carModel"
                                        type="text"
                                        required
                                        value={form.carModel}
                                        onChange={handleChange}
                                        className="form-control custom-input"
                                        placeholder="مثلاً: پژو ۲۰۷ اتومات ۱۴۰۰"
                                    />
                                </div>

                                <div className="col-12 col-sm-6">
                                    <label htmlFor="symptom" className="form-label small text-light">
                                        خدمت موردنیاز یا علامت خرابی
                                    </label>
                                    <select
                                        id="symptom"
                                        name="symptom"
                                        value={form.symptom}
                                        onChange={handleChange}
                                        className="form-select custom-input"
                                    >
                                        {symptomOptions.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-12">
                                    <label htmlFor="notes" className="form-label small text-light">
                                        توضیحات بیشتر (اختیاری)
                                    </label>
                                    <textarea
                                        id="notes"
                                        name="notes"
                                        rows="3"
                                        value={form.notes}
                                        onChange={handleChange}
                                        className="form-control custom-input"
                                        placeholder="مثلاً: نیاز به تعویض روغن و فیلتر یا استعلام قیمت ساعت گیربکس..."
                                    />
                                </div>

                                <div className="col-12 pt-2">
                                    <button
                                        type="submit"
                                        className="btn btn-accent w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                                    >
                                        <Send size={18} />
                                        <span>ارسال درخواست در واتساپ</span>
                                    </button>
                                </div>

                                {submitted && (
                                    <div className="col-12">
                                        <div className="alert alert-success bg-success bg-opacity-10 border-success border-opacity-25 text-success small d-flex align-items-center gap-2 mb-0 py-2">
                                            <CheckCircle2 size={18} className="flex-shrink-0" />
                                            <span>
                                                پیام شما آماده شد. در صفحه واتساپ دکمه ارسال را بزنید یا مستقیم تماس بگیرید.
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>

                    {/* ستون اطلاعات تماس، ساعت کاری و مسیریابی */}
                    <div className="col-12 col-lg-5" data-aos="fade-up" data-aos-delay="100">
                        <div className="surface-card p-3 p-md-4 p-lg-5 h-100 d-flex flex-column justify-content-between gap-4">
                            <div className="d-flex flex-column gap-4">
                                <h3 className="h4 fw-bold text-white mb-0">اطلاعات تماس و مسیر دسترسی</h3>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="icon-box">
                                        <Phone size={22} />
                                    </div>
                                    <div>
                                        <div className="small text-muted-custom mb-1">شماره‌های تماس و مشاوره فوری</div>
                                        <div className="d-flex flex-column gap-1">
                                            <a
                                                href={`tel:${siteConfig.phone}`}
                                                className="fs-5 fw-bold text-white text-decoration-none"
                                                dir="ltr"
                                            >
                                                {siteConfig.phoneDisplay}
                                            </a>
                                            <a
                                                href={`tel:${siteConfig.phone2}`}
                                                className="fs-5 fw-bold text-accent text-decoration-none"
                                                dir="ltr"
                                            >
                                                {siteConfig.phone2Display}
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="icon-box">
                                        <MapPin size={22} />
                                    </div>
                                    <div>
                                        <div className="small text-muted-custom mb-1">آدرس کلینیک</div>
                                        <p className="text-light mb-0 lh-base">{siteConfig.address}</p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="icon-box">
                                        <Clock size={22} />
                                    </div>
                                    <div>
                                        <div className="small text-muted-custom mb-1">ساعات کاری</div>
                                        <p className="text-light mb-0">{siteConfig.workingHours}</p>
                                    </div>
                                </div>
                            </div>

                            {/* دکمه‌های مسیریابی آنلاین */}
                            <div className="pt-3 border-top border-secondary border-opacity-25">
                                <div className="d-flex align-items-center gap-2 small text-white fw-bold mb-3">
                                    <Navigation size={16} className="text-accent" />
                                    <span>مسیریابی مستقیم تا درب مجموعه:</span>
                                </div>

                                <div className="row g-2">
                                    <div className="col-4">
                                        <a
                                            href={siteConfig.maps.neshan}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-outline-light btn-sm w-100 py-2"
                                        >
                                            نشان
                                        </a>
                                    </div>
                                    <div className="col-4">
                                        <a
                                            href={siteConfig.maps.balad}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-outline-light btn-sm w-100 py-2"
                                        >
                                            بلد
                                        </a>
                                    </div>
                                    <div className="col-4">
                                        <a
                                            href={siteConfig.maps.google}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-outline-light btn-sm w-100 py-2"
                                        >
                                            گوگل‌مپ
                                        </a>
                                    </div>
                                </div>

                                <a
                                    href={`https://wa.me/${siteConfig.whatsapp}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-success w-100 mt-3 py-2 d-flex align-items-center justify-content-center gap-2 fw-bold"
                                >
                                    <MessageCircle size={18} />
                                    <span>ارسال پیام در واتساپ</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}