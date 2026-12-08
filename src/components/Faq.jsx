import { useState } from 'react';
import { HelpCircle, ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { faqItems, siteConfig } from '../data/siteData';

export default function Faq() {
    const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);

    const toggleItem = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    // اسکیمای FAQPage برای نمایش سوالات در نتایج گوگل (سئو)
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };

    return (
        <section id="faq" className="section-padding section-alt">
            {/* تزریق JSON-LD مخصوص سئوی سوالات متداول */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className="container">
                <div className="row g-4 g-lg-5 align-items-start">
                    {/* ستون عنوان و راهنمایی تماس (روی دسکتاپ Sticky) */}
                    <div className="col-12 col-lg-4" data-aos="fade-up">
                        <div className="faq-sticky-box">
                            <span className="hero-badge mb-3">
                                <HelpCircle size={16} />
                                <span>پاسخ به پرسش‌های پرتکرار</span>
                            </span>

                            <h2 className="section-title mb-3">
                                سوالات متداول <span className="text-accent">تعمیر گیربکس</span>
                            </h2>

                            <p className="text-muted-custom lh-lg mb-4">
                                پرتکرارترین سوالاتی که مالکان خودرو پیش از مراجعه درباره هزینه، زمان تعمیر، تعویض روغن و گارانتی می‌پرسند.
                            </p>

                            <div className="surface-card p-3 p-md-4">
                                <h3 className="h6 fw-bold text-white mb-2">
                                    پاسخ سوال خود را پیدا نکردید؟
                                </h3>
                                <p className="small text-muted-custom lh-base mb-3">
                                    مستقیم با کارشناس فنی ما تماس بگیرید یا مدل خودرو و علائم آن را در واتساپ بفرستید.
                                </p>

                                <div className="d-grid gap-2">
                                    <a
                                        href={`tel:${siteConfig.phone}`}
                                        className="btn btn-accent d-flex align-items-center justify-content-center gap-2 py-2"
                                    >
                                        <Phone size={17} />
                                        <span>تماس با کارشناس فنی</span>
                                    </a>
                                    <a
                                        href={`https://wa.me/${siteConfig.whatsapp}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-outline-light d-flex align-items-center justify-content-center gap-2 py-2"
                                    >
                                        <MessageCircle size={17} />
                                        <span>پرسش در واتساپ</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ستون آکاردئون سوالات */}
                    <div className="col-12 col-lg-8" data-aos="fade-up" data-aos-delay="100">
                        <div className="d-flex flex-column gap-3">
                            {faqItems.map((item) => {
                                const isOpen = openId === item.id;
                                return (
                                    <div
                                        key={item.id}
                                        className={`faq-item ${isOpen ? 'active' : ''}`}
                                    >
                                        <h3 className="m-0">
                                            <button
                                                type="button"
                                                className="faq-trigger"
                                                onClick={() => toggleItem(item.id)}
                                                aria-expanded={isOpen}
                                                aria-controls={`faq-panel-${item.id}`}
                                            >
                                                <span>{item.question}</span>
                                                <span className="faq-chevron">
                                                    <ChevronDown size={18} />
                                                </span>
                                            </button>
                                        </h3>

                                        {isOpen && (
                                            <div
                                                id={`faq-panel-${item.id}`}
                                                className="faq-answer"
                                            >
                                                {item.answer}
                                            </div>
                                        )}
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