import { useState } from "react";

const questions = [
  {
    question: "هل أقدر أستخدم الموقع من غير حساب؟",
    answer: "نعم، تقدر تتصفح الخدمات وتقارن بينها كضيف، لكن تحتاج حساب قبل الدفع.",
  },
  {
    question: "هل أقدر أحجز أكثر من خدمة لنفس المناسبة؟",
    answer:
      "نعم، تقدر تجمع خدمات مختلفة لمناسبتك وتتابع تفاصيل حجوزاتك من حسابك.",
  },
  {
    question: "هل أقدر أقارن بين الموردين؟",
    answer:
      "أكيد، تقدر تشوف تفاصيل الخدمات والأسعار والتقييمات عشان تختار الأنسب لك.",
  },
  {
    question: "كيف أعرف إجمالي تكلفة الحجز؟",
    answer:
      "هتلاقي السعر والتفاصيل موضحة قبل تأكيد الحجز، راجعها للتأكد من إجمالي التكلفة.",
  },
  {
    question: "كيف أتابع حالة حجزي؟",
    answer:
      "من حسابك تقدر تتابع حالة حجوزاتك وأي تحديثات مرتبطة بمناسبتك.",
  },
  {
    question: "هل الدفع يتم أونلاين؟",
    answer:
      "نعم، تقدر تكمل الدفع أونلاين بعد مراجعة تفاصيل الحجز والتكلفة.",
  },
];

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="px-5 py-14 sm:px-8 sm:py-16 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1368px]">
        <header className="mb-6 ml-auto w-full max-w-[620px] text-right" dir="rtl">
          <h2
            id="faq-title"
            className="m-0 text-[24px] font-bold leading-9 sm:text-[28px] sm:leading-[48px]"
          >
            عندك سؤال؟ إحنا هنا نساعدك
          </h2>
          <p className="m-0 text-[14px] leading-6 text-[#85808A] sm:text-base">
            تعرّف على أهم التفاصيل المتعلقة باستخدام المنصة والحجز.
          </p>
        </header>

        <div className="space-y-3">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            const triggerId = `faq-question-${index + 1}`;
            const panelId = `faq-answer-${index + 1}`;

            return (
              <article
                className="overflow-hidden rounded-xl bg-[#F8F8F8]"
                key={item.question}
              >
                <h3 className="m-0">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-[88px] w-full items-center justify-between gap-4 px-4 py-5 text-right [direction:ltr] sm:px-6 sm:py-6"
                  >
                    <svg
                      className={`h-3 w-5 shrink-0 text-[#85808A] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      viewBox="0 0 20 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="m2 2 8 8 8-8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span dir="rtl" className="text-[16px] font-medium leading-7 text-[#242126] sm:text-[18px] sm:leading-8">
                      {item.question}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="px-4 pb-4 text-right text-[14px] leading-6 text-[#55515A] sm:px-6 sm:pb-5 sm:text-[15px]"
                    dir="rtl"
                  >
                    {item.answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
