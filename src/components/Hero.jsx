// componnent from project 
import {
    Phone,
    CalendarCheck,
    ShieldCheck,
    SearchCheck,
    PackageCheck,
    CheckCircle2,
} from 'lucide-react';
import { siteConfig, heroHighlights } from '../data/siteData';

const iconMap = {
    shield: <ShieldCheck size={26} />,
    search: <SearchCheck size={26} />,
    package: <PackageCheck size={26} />,
};

const preCheckSteps = [
    "تعمیر تخصصی تمامی گیربکس‌های ایرانی و خارجی (AT / CVT / DCT)",
    "خدمات دوره‌ای تعویض روغن، فیلتر و سردکن گیربکس",
    "تعمیر تخصصی ساعت گیربکس و شیفتر دنده",
    "فروش و نصب مستقیم قطعات اورجینال با کمترین هزینه",
];

export default function Hero() {
    return (
        <section id="home" className="hero-section">
            <div className="container">
                <div className="row align-items-center g-4 g-lg-5">
                    {/* ستون متن اصلی */}
                    <div className="col-lg-7" data-aos="fade-up">
                        <div className="hero-badge mb-3">
                            <ShieldCheck size={16} />
                            <span>مشهد، بلوار وکیل‌آباد | {siteConfig.motto}</span>
                        </div>

                        <h1 className="display-5 fw-bold text-white lh-base mb-3">
                            کلینیک تخصصی <span className="text-accent">گیربکس اتومات</span> و فروش قطعات اورجینال
                        </h1>

                        <p className="fs-6 text-muted-custom lh-lg mb-4">
                            تعمیر تخصصی تمامی گیربکس‌های ایرانی و خارجی (CVT، DCT، AT و AL4)، سرویس دوره‌ای روغن، فیلتر و سردکن، تعمیر ساعت گیربکس و شیفتر با تشخیص دقیق و کمترین هزینه در مشهد.
                        </p>

                        <div className="d-flex flex-column flex-sm-row flex-wrap gap-2 gap-sm-3">
                            <a
                                href={`tel:${siteConfig.phone}`}
                                className="btn btn-accent btn-lg px-4 py-3 d-flex align-items-center justify-content-center gap-2"
                            >
                                <Phone size={20} />
                                <span>تماس مستقیم و مشاوره</span>
                            </a>
                            <a
                                href="#contact"
                                className="btn btn-outline-light btn-lg px-4 py-3 d-flex align-items-center justify-content-center gap-2"
                            >
                                <CalendarCheck size={20} />
                                <span>درخواست پذیرش یا استعلام قطعه</span>
                            </a>
                        </div>
                    </div>

                    {/* ستون کارت خلاصه خدمات کلینیک */}
                    <div className="col-lg-5" data-aos="fade-up" data-aos-delay="150">
                        <div className="surface-card p-3 p-md-4 p-lg-5 position-relative">
                            <span className="badge bg-warning text-dark mb-3 px-3 py-2">
                                {siteConfig.motto}
                            </span>
                            <h2 className="h4 fw-bold text-white mb-2">
                                قبل از باز کردن گیربکس، عیب‌یابی دقیق مهم است
                            </h2>
                            <p className="small text-muted-custom lh-lg mb-4">
                                تشخیص صحیح ایراد مکانیکی، هیدرولیکی یا الکترونیکی جلوی تعویض غیرضروری قطعات را می‌گیرد و هزینه تعمیر شما را به حداقل می‌رساند.
                            </p>

                            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                                {preCheckSteps.map((step, index) => (
                                    <li key={index} className="d-flex align-items-start gap-2 small text-light">
                                        <CheckCircle2 size={19} className="text-accent flex-shrink-0 mt-1" />
                                        <span className="lh-base">{step}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ۳ کارت مزیت اصلی */}
                <div className="row g-3 g-md-4 mt-4 pt-2">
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