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

const SERVICE_ICONS = {
  droplets: Droplets,
  cog: Cog,
  sliders: SlidersHorizontal,
  package: PackageCheck,
};

const buildInquiryText = (title) =>
  encodeURIComponent(`سلام، برای «${title}» و استعلام هزینه پیام می‌دهم.`);

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-padding">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="hero-badge mb-3">
            <Wrench size={16} aria-hidden="true" />
            <span>{siteConfig.motto}</span>
          </span>
          <h2 id="services-heading" className="section-title mb-3">
            خدمات تخصصی و <span className="text-accent">فروش قطعات اورجینال</span>
          </h2>
          <p className="section-subtitle mx-auto mb-0">
            انجام تمامی سرویس‌های دوره‌ای، تعمیرات تخصصی قطعات داخلی گیربکس و عرضه مستقیم قطعات اصلی برای خودروهای ایرانی و خارجی در مشهد
          </p>
        </div>

        <div className="row g-3 g-md-4">
          {specializedServices.map((service, idx) => {
            const IconComponent = SERVICE_ICONS[service.icon];
            const encodedText = buildInquiryText(service.title);

            return (
              <div
                key={service.id}
                className="col-12 col-md-6"
                data-aos="fade-up"
                data-aos-delay={(idx % 2) * 100}
              >
                <article className="surface-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="icon-box" aria-hidden="true">
                        {IconComponent && <IconComponent size={24} />}
                      </div>
                      <div>
                        <h3 className="h5 fw-bold text-white mb-1">{service.title}</h3>
                        <div className="small text-accent fw-semibold">{service.subtitle}</div>
                      </div>
                    </div>
                    <p className="small text-muted-custom lh-lg mb-3">{service.desc}</p>
                  </div>

                  <div className="pt-3 border-top border-secondary border-opacity-25 d-flex flex-wrap align-items-center gap-3">
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}?text=${encodedText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`استعلام ${service.title} در واتساپ`}
                      className="symptom-wa-link d-inline-flex align-items-center gap-1"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      <span>واتساپ</span>
                    </a>
                    <span className="text-secondary opacity-50" aria-hidden="true">|</span>
                    <a
                      href={`https://t.me/${siteConfig.telegram}?text=${encodedText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`استعلام ${service.title} در تلگرام`}
                      className="symptom-tg-link d-inline-flex align-items-center gap-1"
                    >
                      <Send size={15} aria-hidden="true" />
                      <span>تلگرام</span>
                    </a>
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