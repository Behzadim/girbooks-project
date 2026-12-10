import {
  Droplets,
  Cog,
  SlidersHorizontal,
  PackageCheck,
  Wrench,
  MessageCircle,
  Send,
} from 'lucide-react';
import { specializedServices, siteConfig } from '../data/siteData';

const serviceIcons = {
  droplets: <Droplets size={24} />,
  cog: <Cog size={24} />,
  sliders: <SlidersHorizontal size={24} />,
  package: <PackageCheck size={24} />,
};

export default function Services() {
  const buildText = (title) =>
    encodeURIComponent(`سلام، برای «${title}» و استعلام هزینه پیام می‌دهم.`);

  return (
    <section id="services" className="section-padding">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="hero-badge mb-3">
            <Wrench size={16} />
            <span>{siteConfig.motto}</span>
          </span>
          <h2 className="section-title mb-3">
            خدمات تخصصی و <span className="text-accent">فروش قطعات اورجینال</span>
          </h2>
          <p className="section-subtitle mx-auto mb-0">
            انجام تمامی سرویس‌های دوره‌ای، تعمیرات تخصصی قطعات داخلی گیربکس و عرضه مستقیم قطعات اصلی برای خودروهای ایرانی و خارجی در مشهد
          </p>
        </div>

        <div className="row g-3 g-md-4">
          {specializedServices.map((service, idx) => (
            <div
              key={service.id}
              className="col-12 col-md-6"
              data-aos="fade-up"
              data-aos-delay={(idx % 2) * 100}
            >
              <div className="surface-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="icon-box">{serviceIcons[service.icon]}</div>
                    <div>
                      <h3 className="h5 fw-bold text-white mb-1">{service.title}</h3>
                      <div className="small text-accent fw-semibold">{service.subtitle}</div>
                    </div>
                  </div>
                  <p className="small text-muted-custom lh-lg mb-3">{service.desc}</p>
                </div>

                <div className="pt-3 border-top border-secondary border-opacity-25 d-flex flex-wrap align-items-center gap-3">
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${buildText(service.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="symptom-wa-link d-inline-flex align-items-center gap-1"
                  >
                    <MessageCircle size={16} />
                    <span>واتساپ</span>
                  </a>
                  <span className="text-secondary opacity-50">|</span>
                  <a
                    href={`https://t.me/${siteConfig.telegram}?text=${buildText(service.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="symptom-tg-link d-inline-flex align-items-center gap-1"
                  >
                    <Send size={15} />
                    <span>تلگرام</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}