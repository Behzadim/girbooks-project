import { Calculator, CheckCircle2, Phone, CarFront } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { costFactors, coveredBrands, siteConfig } from '../data/siteData';

const SWIPER_MODULES = [Autoplay];

const SWIPER_AUTOPLAY = {
  delay: 2200,
  disableOnInteraction: false,
};

const SWIPER_BREAKPOINTS = {
  0: { slidesPerView: 2 },
  576: { slidesPerView: 3 },
  768: { slidesPerView: 4 },
  1200: { slidesPerView: 6 },
};

export default function CostAndBrands() {
  return (
    <section
      id="cost-and-brands"
      aria-labelledby="cost-heading"
      className="section-padding"
    >
      <div className="container">
        {/* بخش برآورد هزینه تعمیر */}
        <div className="surface-card p-3 p-md-4 p-lg-5 mb-5" data-aos="fade-up">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="hero-badge mb-3">
                <Calculator size={16} aria-hidden="true" />
                <span>شفافیت کامل در قیمت‌گذاری</span>
              </span>
              <h2 id="cost-heading" className="section-title mb-3">
                هزینه تعمیر گیربکس اتوماتیک <span className="text-accent">چقدر است؟</span>
              </h2>
              <p className="text-muted-custom lh-lg mb-4">
                هزینه تعمیر گیربکس عدد ثابتی ندارد. خودرویی که تنها دچار ایراد در یک شیر برقی یا نشتی روغن است، هزینه‌ای بسیار کمتر از خودرویی دارد که صفحات یا توربین آن آسیب دیده است. به همین دلیل ابتدا عیب‌یابی انجام شده و پیش از هر کاری هزینه دقیق به شما اعلام می‌شود.
              </p>

              <div className="d-flex flex-column flex-sm-row gap-2 gap-sm-3">
                <a
                  href={`tel:${siteConfig.phone}`}
                  aria-label={`تماس برای مشاوره و برآورد هزینه با شماره ${siteConfig.phoneDisplay}`}
                  className="btn btn-accent px-4 py-2 py-md-3 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <Phone size={18} aria-hidden="true" />
                  <span>مشاوره و برآورد هزینه</span>
                </a>
                <a
                  href="#contact"
                  className="btn btn-outline-light px-4 py-2 py-md-3 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <span>ثبت درخواست عیب‌یابی رایگان</span>
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="p-3 p-md-4 rounded-4 bg-dark bg-opacity-50 border border-secondary border-opacity-25">
                <h3 className="h6 fw-bold text-white mb-3">
                  عوامل تعیین‌کننده هزینه نهایی:
                </h3>
                <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                  {costFactors.map((factor) => (
                    <li
                      key={factor}
                      className="d-flex align-items-start gap-2 small text-light"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-accent flex-shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="lh-base">{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* بخش خودروهای تحت پوشش (اسلایدر ریسپانسیو) */}
        <div className="pt-3" data-aos="fade-up" aria-labelledby="brands-heading">
          <div className="text-center mb-4">
            <span className="hero-badge mb-3">
              <CarFront size={16} aria-hidden="true" />
              <span>پوشش کامل خودروهای بازار ایران</span>
            </span>
            <h2 id="brands-heading" className="section-title mb-2">
              خودروهای <span className="text-accent">تحت پوشش</span>
            </h2>
            <p className="section-subtitle mx-auto mb-0">
              پذیرش و تعمیر تخصصی انواع خودروهای چینی، کره‌ای، ژاپنی، فرانسوی و آلمانی مجهز به گیربکس اتوماتیک
            </p>
          </div>

          <Swiper
            modules={SWIPER_MODULES}
            spaceBetween={14}
            loop
            autoplay={SWIPER_AUTOPLAY}
            breakpoints={SWIPER_BREAKPOINTS}
            className="py-2"
          >
            {coveredBrands.map((brand) => (
              <SwiperSlide key={brand.en}>
                <div className="brand-slide-card">
                  <div className="fw-bold text-white mb-1">{brand.name}</div>
                  <div className="small text-muted-custom" dir="ltr" lang="en">
                    {brand.en}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}