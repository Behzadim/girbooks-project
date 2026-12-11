import { useRef, useState } from 'react';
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

const SYMPTOM_OPTIONS = [
  'خدمات دوره‌ای (تعویض روغن، فیلتر و سردکن)',
  'تعمیر تخصصی ساعت گیربکس',
  'تعمیر تخصصی شیفتر دنده',
  'استعلام و خرید قطعات اورجینال گیربکس',
  'تقه زدن هنگام تعویض دنده',
  'تأخیر در حرکت D یا R / گاز هرز خوردن',
  'گیر کردن روی یک دنده / روشن شدن چراغ چک',
  'سایر موارد / نیاز به مشاوره',
];

const INITIAL_FORM = {
  name: '',
  phone: '',
  carModel: '',
  symptom: SYMPTOM_OPTIONS[0],
  notes: '',
};

const MAP_PROVIDERS = [
  { key: 'neshan', label: 'نشان', ariaLabel: 'مسیریابی تا کلینیک در نشان' },
  { key: 'balad', label: 'بلد', ariaLabel: 'مسیریابی تا کلینیک در بلد' },
  { key: 'google', label: 'گوگل‌مپ', ariaLabel: 'مسیریابی تا کلینیک در گوگل‌مپ' },
];

function buildBookingUrl(form, selectedChannel) {
  const message = [
    `سلام، درخواست پذیرش / استعلام از سایت ${siteConfig.brandName}:`,
    `نام: ${form.name.trim()}`,
    `شماره تماس: ${form.phone.trim()}`,
    `مدل خودرو: ${form.carModel.trim()}`,
    `موضوع درخواست: ${form.symptom}`,
    form.notes.trim() ? `توضیحات: ${form.notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const encoded = encodeURIComponent(message);
  return selectedChannel === 'telegram'
    ? `https://t.me/${siteConfig.telegram}?text=${encoded}`
    : `https://wa.me/${siteConfig.whatsapp}?text=${encoded}`;
}

export default function ContactBooking() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submittedChannel, setSubmittedChannel] = useState(null);
  const channelRef = useRef('whatsapp');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedChannel = e.nativeEvent?.submitter?.value || channelRef.current;
    const url = buildBookingUrl(form, selectedChannel);

    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedChannel(selectedChannel);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-padding">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="hero-badge mb-3">
            <CalendarCheck size={16} aria-hidden="true" />
            <span>نوبت‌دهی سریع و استعلام قطعات</span>
          </span>
          <h2 id="contact-heading" className="section-title mb-3">
            پذیرش آنلاین و <span className="text-accent">تماس با ما</span>
          </h2>
          <p className="section-subtitle mx-auto mb-0">
            مشخصات خودرو و نوع خدمت یا قطعه موردنیاز را ثبت کنید تا مستقیماً در واتساپ یا تلگرام با کارشناس فنی هماهنگ شوید.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-7" data-aos="fade-up">
            <div className="surface-card p-3 p-md-4 p-lg-5 h-100">
              <h3 className="h4 fw-bold text-white mb-2">فرم درخواست پذیرش و مشاوره</h3>
              <p className="small text-muted-custom mb-4">
                پس از پر کردن فرم، روی پیام‌رسان دلخواه (واتساپ یا تلگرام) کلیک کنید تا اطلاعات آماده ارسال شود.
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
                    autoComplete="name"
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
                    inputMode="tel"
                    autoComplete="tel"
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
                    {SYMPTOM_OPTIONS.map((opt) => (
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
                    rows={3}
                    value={form.notes}
                    onChange={handleChange}
                    className="form-control custom-input"
                    placeholder="مثلاً: نیاز به تعویض روغن و فیلتر یا استعلام قیمت ساعت گیربکس..."
                  />
                </div>

                <div className="col-6 pt-2">
                  <button
                    type="submit"
                    value="whatsapp"
                    onClick={() => {
                      channelRef.current = 'whatsapp';
                    }}
                    className="btn btn-success fw-bold w-100 py-3 px-2 d-flex align-items-center justify-content-center gap-2"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>ارسال در واتساپ</span>
                  </button>
                </div>

                <div className="col-6 pt-2">
                  <button
                    type="submit"
                    value="telegram"
                    onClick={() => {
                      channelRef.current = 'telegram';
                    }}
                    className="btn btn-telegram w-100 py-3 px-2 d-flex align-items-center justify-content-center gap-2"
                  >
                    <Send size={17} aria-hidden="true" />
                    <span>ارسال در تلگرام</span>
                  </button>
                </div>

                {submittedChannel && (
                  <div className="col-12" role="status" aria-live="polite">
                    <div className="alert alert-success bg-success bg-opacity-10 border-success border-opacity-25 text-success small d-flex align-items-center gap-2 mb-0 py-2">
                      <CheckCircle2 size={18} className="flex-shrink-0" aria-hidden="true" />
                      <span>
                        پیام شما آماده شد. در صفحه{' '}
                        {submittedChannel === 'telegram' ? 'تلگرام' : 'واتساپ'} دکمه ارسال را بزنید یا مستقیم تماس بگیرید.
                      </span>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>

          <div className="col-12 col-lg-5" data-aos="fade-up" data-aos-delay="100">
            <div className="surface-card p-3 p-md-4 p-lg-5 h-100 d-flex flex-column justify-content-between gap-4">
              <div className="d-flex flex-column gap-4">
                <h3 className="h4 fw-bold text-white mb-0">اطلاعات تماس و مسیر دسترسی</h3>

                <div className="d-flex align-items-start gap-3">
                  <div className="icon-box" aria-hidden="true">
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
                  <div className="icon-box" aria-hidden="true">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <div className="small text-muted-custom mb-1">آدرس کلینیک</div>
                    <address className="text-light mb-0 lh-base fst-normal">
                      {siteConfig.address}
                    </address>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="icon-box" aria-hidden="true">
                    <Clock size={22} />
                  </div>
                  <div>
                    <div className="small text-muted-custom mb-1">ساعات کاری</div>
                    <p className="text-light mb-0">{siteConfig.workingHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-top border-secondary border-opacity-25">
                <div className="d-flex align-items-center gap-2 small text-white fw-bold mb-3">
                  <Navigation size={16} className="text-accent" aria-hidden="true" />
                  <span>مسیریابی مستقیم تا درب مجموعه:</span>
                </div>

                <div className="row g-2">
                  {MAP_PROVIDERS.map((provider) => (
                    <div className="col-4" key={provider.key}>
                      <a
                        href={siteConfig.maps[provider.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={provider.ariaLabel}
                        className="btn btn-outline-light btn-sm w-100 py-2"
                      >
                        {provider.label}
                      </a>
                    </div>
                  ))}
                </div>

                <div className="row g-2 mt-2">
                  <div className="col-6">
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="گفت‌وگو در واتساپ"
                      className="btn btn-success w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-bold"
                    >
                      <MessageCircle size={17} aria-hidden="true" />
                      <span>واتساپ</span>
                    </a>
                  </div>
                  <div className="col-6">
                    <a
                      href={`https://t.me/${siteConfig.telegram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="گفت‌وگو در تلگرام"
                      className="btn btn-telegram w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                    >
                      <Send size={16} aria-hidden="true" />
                      <span>تلگرام</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}