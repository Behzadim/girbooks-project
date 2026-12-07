import {
    ClipboardList,
    Cpu,
    Gauge,
    Search,
    Wrench,
    ShieldCheck,
    ListChecks,
} from 'lucide-react';
import { repairSteps, siteConfig } from '../data/siteData';

const stepIcons = {
    clipboard: <ClipboardList size={22} />,
    cpu: <Cpu size={22} />,
    gauge: <Gauge size={22} />,
    search: <Search size={22} />,
    wrench: <Wrench size={22} />,
    shield: <ShieldCheck size={22} />,
};

export default function RepairProcess() {
    return (
        <section id="process" className="section-padding">
            <div className="container">
                {/* هدر بخش */}
                <div className="text-center mb-5" data-aos="fade-up">
                    <span className="hero-badge mb-3">
                        <ListChecks size={16} />
                        <span>فرآیند شفاف و مرحله‌به‌مرحله</span>
                    </span>
                    <h2 className="section-title mb-3">
                        مراحل عیب‌یابی و تعمیر در <span className="text-accent">{siteConfig.brandName}</span>
                    </h2>
                    <p className="section-subtitle mx-auto mb-0">
                        هدف ما این است که پیش از تعویض هر قطعه‌ای، علت اصلی خرابی مشخص شود و فقط تعمیرات لازم با هزینه شفاف انجام گیرد.
                    </p>
                </div>

                {/* ۶ کارت مراحل */}
                <div className="row g-3 g-md-4">
                    {repairSteps.map((item, idx) => (
                        <div
                            key={item.step}
                            className="col-12 col-md-6 col-lg-4"
                            data-aos="fade-up"
                            data-aos-delay={(idx % 3) * 90}
                        >
                            <div className="surface-card p-3 p-md-4 h-100 d-flex flex-column">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div className="icon-box">{stepIcons[item.icon]}</div>
                                    <span className="step-number">{item.step}</span>
                                </div>

                                <h3 className="h5 fw-bold text-white mb-2">{item.title}</h3>
                                <p className="small text-muted-custom lh-lg mb-0">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}