import { useState } from 'react';
import { HelpCircle, ChevronDown, Phone, MessageCircle, Send } from 'lucide-react';
import { faqItems, siteConfig } from '../data/siteData';

const FAQ_SCHEMA_JSON = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

export default function Faq() {
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-padding section-alt"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: FAQ_SCHEMA_JSON }}
      />

      <div className="container">
        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-12 col-lg-4" data-aos="fade-up">
            <div className="faq-sticky-box">
              <span className="hero-badge mb-3">
                <HelpCircle size={16} aria-hidden="true" />
                <span>پاسخ به پرسش‌های پرتکرار</span>
              </span>

              <h2 id="faq-heading" className="section-title mb-3">
                سوالات متداول <span className="text-accent">تعمیر گیربکس</span>
              </h2>

              <p className="text-muted-custom lh-lg mb-4">
                پرتکرارترین سوالاتی که مالکان خودرو پیش از مراجعه درباره هزینه، خدمات دوره‌ای، تعمیر ساعت و شیفتر و قطعات اورجینال می‌پرسند.
              </p>

              <div className="surface-card p-3 p-md-4">
                <h3 className="h6 fw-bold text-white mb-2">
                  پاسخ سوال خود را پیدا نکردید؟
                </h3>
                <p className="small text-muted-custom lh-base mb-3">
                  مستقیم با کارشناس فنی ما تماس بگیرید یا مدل خودرو و علائم آن را در واتساپ یا تلگرام بفرستید.
                </p>

                <div className="d-grid gap-2">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    aria-label={`تماس با کارشناس فنی با شماره ${siteConfig.phoneDisplay}`}
                    className="btn btn-accent d-flex align-items-center justify-content-center gap-2 py-2"
                  >
                    <Phone size={17} aria-hidden="true" />
                    <span>تماس با کارشناس فنی</span>
                  </a>
                  <div className="row g-2">
                    <div className="col-6">
                      <a
                        href={`https://wa.me/${siteConfig.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="ارسال سوال در واتساپ"
                        className="btn btn-outline-success w-100 d-flex align-items-center justify-content-center gap-1 py-2"
                      >
                        <MessageCircle size={16} aria-hidden="true" />
                        <span>واتساپ</span>
                      </a>
                    </div>
                    <div className="col-6">
                      <a
                        href={`https://t.me/${siteConfig.telegram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="ارسال سوال در تلگرام"
                        className="btn btn-outline-telegram w-100 d-flex align-items-center justify-content-center gap-1 py-2"
                      >
                        <Send size={15} aria-hidden="true" />
                        <span>تلگرام</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-8" data-aos="fade-up" data-aos-delay="100">
            <div className="d-flex flex-column gap-3">
              {faqItems.map((item) => {
                const isOpen = openId === item.id;
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id} className={`faq-item ${isOpen ? 'active' : ''}`}>
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        className="faq-trigger"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                      >
                        <span>{item.question}</span>
                        <span className="faq-chevron" aria-hidden="true">
                          <ChevronDown size={18} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      hidden={!isOpen}
                      className="faq-answer"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}