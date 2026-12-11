import { AlertTriangle, MessageCircle, PhoneCall, ShieldAlert, Send } from 'lucide-react';
import { gearboxSymptoms, siteConfig } from '../data/siteData';

const PHONE_URL = `tel:${siteConfig.phone}`;
const WHATSAPP_URL = `https://wa.me/${siteConfig.whatsapp}`;
const TELEGRAM_URL = `https://t.me/${siteConfig.telegram}`;

const buildSymptomText = (symptomTitle) =>
  encodeURIComponent(
    `سلام، خودروی من مشکل «${symptomTitle}» دارد. برای مشاوره و عیب‌یابی پیام می‌دهم.`
  );

export default function Symptoms() {
  return (
    <section
      id="symptoms"
      aria-labelledby="symptoms-heading"
      className="section-padding section-alt"
    >
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="hero-badge mb-3">
            <AlertTriangle size={16} aria-hidden="true" />
            <span>پیشگیری از هزینه‌های سنگین تعمیر اساسی</span>
          </span>
          <h2 id="symptoms-heading" className="section-title mb-3">
            علائم خرابی <span className="text-accent">گیربکس اتوماتیک</span>
          </h2>
          <p className="section-subtitle mx-auto mb-0">
            بسیاری از خرابی‌های گیربکس در مراحل اولیه نشانه دارند. مراجعه زودهنگام می‌تواند از آسیب به قطعات اصلی و چند برابر شدن هزینه جلوگیری کند.
          </p>
        </div>

        <div className="row g-3 g-md-4">
          {gearboxSymptoms.map((item, idx) => {
            const encodedText = buildSymptomText(item.title);

            return (
              <div
                key={item.id}
                className="col-12 col-md-6 col-lg-4"
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
              >
                <article className="surface-card symptom-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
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

                  <div className="pt-3 border-top border-secondary border-opacity-25 d-flex flex-wrap align-items-center gap-3">
                    <a
                      href={`${WHATSAPP_URL}?text=${encodedText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`مشاوره مشکل ${item.title} در واتساپ`}
                      className="symptom-wa-link d-inline-flex align-items-center gap-1"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      <span>واتساپ</span>
                    </a>
                    <span className="text-secondary opacity-50" aria-hidden="true">|</span>
                    <a
                      href={`${TELEGRAM_URL}?text=${encodedText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`مشاوره مشکل ${item.title} در تلگرام`}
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

        {/* بنر هشدار */}
        <aside
          aria-labelledby="symptoms-warning-heading"
          className="warning-banner p-3 p-md-4 p-lg-5 mt-5"
          data-aos="fade-up"
        >
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <div className="d-flex align-items-start gap-3">
                <div
                  className="rounded-3 bg-danger bg-opacity-25 text-danger d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: 52, height: 52 }}
                  aria-hidden="true"
                >
                  <ShieldAlert size={28} />
                </div>
                <div>
                  <h3 id="symptoms-warning-heading" className="h4 fw-bold text-white mb-2">
                    با علائم جدی گیربکس رانندگی نکنید!
                  </h3>
                  <p className="small text-light opacity-75 lh-lg mb-0">
                    ادامه رانندگی با تقه شدید، لغزش دنده، تأخیر در حرکت D/R، نشتی روغن یا ورود به حالت اضطراری می‌تواند آسیب را چند برابر کند. پیش از حرکت تماس بگیرید یا پیام بفرستید تا راهنمایی شوید.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 d-flex flex-column gap-2">
              <a
                href={PHONE_URL}
                aria-label={`تماس فوری با کارشناس با شماره ${siteConfig.phoneDisplay}`}
                className="btn btn-danger fw-bold py-2 py-md-3 d-flex align-items-center justify-content-center gap-2"
              >
                <PhoneCall size={18} aria-hidden="true" />
                <span>تماس فوری با کارشناس</span>
              </a>
              <div className="row g-2">
                <div className="col-6">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ارسال پیام فوری در واتساپ"
                    className="btn btn-outline-light btn-sm w-100 py-2 d-flex align-items-center justify-content-center gap-1"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>واتساپ</span>
                  </a>
                </div>
                <div className="col-6">
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ارسال پیام فوری در تلگرام"
                    className="btn btn-outline-telegram btn-sm w-100 py-2 d-flex align-items-center justify-content-center gap-1"
                  >
                    <Send size={15} aria-hidden="true" />
                    <span>تلگرام</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}