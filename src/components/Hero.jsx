import {
    Phone,
    CalendarCheck,
    ShieldCheck,
    SearchCheck,
    Truck,
    CheckCircle2,
} from 'lucide-react';
import { siteConfig, heroHighlights } from '../data/siteData';

const iconMap = {
    shield: <ShieldCheck size={26} />,
    search: <SearchCheck size={26} />,
    truck: <Truck size={26} />,
};

const preCheckSteps = [
    "بررسی علائم و تست عملکرد خودرو",
    "دیاگ و بررسی خطاهای ECU و TCU",
    "بررسی وضعیت روغن، نشتی و فشار",
    "اعلام دقیق ایراد و هزینه پیش از تعمیر",
];

export default function Hero() {
    return (
        <section id="home" className="hero-section">
            <div className="container">
                <div className="row align-items-center g-5">
                    {/* ستون متن و فراخوان عمل */}
                    <div className="col-lg-7" data-aos="fade-up">
                        <div className="hero-badge mb-3">
                            <ShieldCheck size={16} />
                            <span>عیب‌یابی و خودروبر رایگان | {siteConfig.warrantyText}</span>
                        </div>

                        <h1 className="display-5 fw-bold text-white lh-base mb-3">
                            تعمیر تخصصی <span className="text-accent">گیربکس اتوماتیک</span> با تشخیص دقیق و گارانتی
                        </h1>

                        <p className="fs-6 text-muted-custom lh-lg mb-4">
                            اگر گیربکس خودروی شما تقه می‌زند، با تأخیر دنده را درگیر می‌کند، گاز هرز می‌خورد،
                            صدای غیرعادی دارد یا دچار نشتی روغن شده است، پیش از شدیدتر شدن خرابی به‌صورت
                            مرحله‌به‌مرحله عیب‌یابی و تعمیر می‌شود.
                        </p>

                        <div className="d-flex flex-wrap gap-3">
                            <a
                                href={`tel:${siteConfig.phone}`}
                                className="btn btn-accent btn-lg px-4 py-3 d-flex align-items-center gap-2"
                            >
                                <Phone size={20} />
                                <span>تماس مستقیم و مشاوره</span>
                            </a>
                            <a
                                href="#contact"
                                className="btn btn-outline-light btn-lg px-4 py-3 d-flex align-items-center gap-2"
                            >
                                <CalendarCheck size={20} />
                                <span>درخواست پذیرش آنلاین</span>
                            </a>
                        </div>
                    </div>

                    {/* ستون کارت عیب‌یابی (الهام‌گرفته از بخش "قبل از باز کردن گیربکس") */}
                    <div className="col-lg-5" data-aos="fade-up" data-aos-delay="150">
                        <div className="surface-card p-4 p-md-5 position-relative">
                            <span className="badge bg-warning text-dark mb-3 px-3 py-2">
                                اصل اول ما: بدون باز کردن بی‌مورد
                            </span>
                            <h2 className="h4 fw-bold text-white mb-2">
                                قبل از باز کردن گیربکس، عیب‌یابی مهم است
                            </h2>
                            <p className="small text-muted-custom lh-lg mb-4">
                                یک علامت مثل تقه یا تأخیر می‌تواند علت مکانیکی، هیدرولیکی یا الکترونیکی داشته باشد.
                                تشخیص درست جلوی تعویض غیرضروری قطعات را می‌گیرد.
                            </p>

                            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                                {preCheckSteps.map((step, index) => (
                                    <li key={index} className="d-flex align-items-center gap-2 text-light">
                                        <CheckCircle2 size={20} className="text-accent flex-shrink-0" />
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ۳ کارت مزیت اصلی (چرا ما؟) */}
                <div className="row g-4 mt-4 pt-3">
                    {heroHighlights.map((item, idx) => (
                        <div
                            key={item.id}
                            className="col-md-4"
                            data-aos="fade-up"
                            data-aos-delay={idx * 100}
                        >
                            <div className="surface-card p-4 h-100 d-flex align-items-start gap-3">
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