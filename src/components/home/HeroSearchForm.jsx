import { useState } from "react";
import {
  FiCalendar,
  FiChevronDown,
  FiGrid,
  FiMapPin,
  FiSearch,
  FiTag,
  FiUsers,
} from "react-icons/fi";

const fieldClass =
  "flex h-12 min-w-0 items-center justify-between gap-3 rounded-full border border-white/15 bg-white/[0.08] px-3 text-sm text-white/75 outline-none transition focus-within:border-white/40 focus-within:bg-white/[0.12]";
const labelClass = "mb-2 flex h-5 items-center gap-1.5 text-sm leading-5 text-white/90";
const iconClass = "h-4 w-4 shrink-0 text-white/75";

function HeroSearchForm({ onSearch }) {
  const [searchMode, setSearchMode] = useState("service");
  const [formData, setFormData] = useState({
    serviceType: "venues",
    eventDate: "",
    city: "",
    maxBudget: "",
    guestCount: "",
  });

  function updateField(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSearch?.({ mode: searchMode, ...formData });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-[759px] flex-col rounded-3xl border border-white/20 bg-[#231b18]/55 p-4 text-white shadow-[0_12px_50px_rgba(0,0,0,0.18)] backdrop-blur-[50px] sm:p-6 2xl:min-h-[596px] 2xl:translate-y-[5px]"
    >
      <h2 className="text-right text-2xl font-semibold leading-9 sm:text-[30px] sm:leading-[48px]">
        ابحث، قارن، واحجز بكل سهولة
      </h2>
      <p className="mt-1 text-right text-sm leading-6 text-white/80 sm:text-base">
        تصفّح مجموعة متنوعة من خدمات المناسبات، واختر الأنسب لاحتياجاتك وميزانيتك في خطوات بسيطة.
      </p>

      <div className="mt-6 flex h-14 items-center rounded-full bg-white/[0.08] p-2">
        <button
          type="button"
          onClick={() => setSearchMode("service")}
          aria-pressed={searchMode === "service"}
          className={`flex h-10 flex-1 items-center justify-center gap-2 rounded-full px-2 text-sm transition sm:text-base ${searchMode === "service" ? "bg-white/[0.12]" : "hover:bg-white/[0.08]"}`}
        >
          <FiSearch className="h-4 w-4" />
          <span>البحث عن الخدمة</span>
        </button>
        <button
          type="button"
          onClick={() => setSearchMode("complete")}
          aria-pressed={searchMode === "complete"}
          className={`flex h-10 flex-1 items-center justify-center gap-2 rounded-full px-2 text-sm transition sm:text-base ${searchMode === "complete" ? "bg-white/[0.12]" : "hover:bg-white/[0.08]"}`}
        >
          <FiCalendar className="h-4 w-4" />
          <span>حجز مناسبة كاملة</span>
        </button>
      </div>

      <div className="mt-6">
        <label htmlFor="service-type" className={`${labelClass} justify-start`}>
          <FiGrid className={iconClass} />
          <span>نوع الخدمة</span>
        </label>
        <div className={fieldClass}>
          <select
            id="service-type"
            name="serviceType"
            value={formData.serviceType}
            onChange={updateField}
            className="w-full appearance-none bg-transparent text-right text-white outline-none [&>option]:bg-[#362923]"
          >
            <option value="venues">القاعات</option>
            <option value="photography">التصوير</option>
            <option value="flowers-decor">الزهور والديكور</option>
            <option value="restaurants-cafes">المطاعم والكافيهات</option>
          </select>
          <FiChevronDown className={iconClass} />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
        <div>
          <label htmlFor="event-date" className={`${labelClass} justify-start`}>
            <FiCalendar className={iconClass} />
            <span>تاريخ المناسبة</span>
          </label>
          <div className={fieldClass}>
            <input
              id="event-date"
              name="eventDate"
              type="text"
              value={formData.eventDate}
              onChange={updateField}
              placeholder="اختار التاريخ"
              onFocus={(event) => { event.currentTarget.type = "date"; }}
              onBlur={(event) => { if (!event.currentTarget.value) event.currentTarget.type = "text"; }}
              className="min-w-0 flex-1 bg-transparent text-right text-white/75 placeholder:text-white/65 outline-none [color-scheme:dark]"
            />
            <FiCalendar className={iconClass} />
          </div>
        </div>

        <div>
          <label htmlFor="event-city" className={`${labelClass} justify-start`}>
            <FiMapPin className={iconClass} />
            <span>المدينة / المنطقة</span>
          </label>
          <div className={fieldClass}>
            <input
              id="event-city"
              name="city"
              type="text"
              value={formData.city}
              onChange={updateField}
              placeholder="اكتب المدينة"
              className="w-full bg-transparent text-right text-white placeholder:text-white/65 outline-none"
            />
            <FiChevronDown className={iconClass} />
          </div>
        </div>

        <div>
          <label htmlFor="max-budget" className={`${labelClass} justify-start`}>
            <FiTag className={iconClass} />
            <span>الميزانية التقريبية</span>
          </label>
          <div className={fieldClass}>
            <input
              id="max-budget"
              name="maxBudget"
              type="number"
              min="0"
              value={formData.maxBudget}
              onChange={updateField}
              placeholder="الحد الأقصى"
              className="w-full bg-transparent text-right text-white placeholder:text-white/65 outline-none"
            />
            <span className="shrink-0 text-white">ج.م</span>
          </div>
        </div>

        <div>
          <label htmlFor="guest-count" className={`${labelClass} justify-start`}>
            <FiUsers className={iconClass} />
            <span>عدد الضيوف</span>
          </label>
          <div className={fieldClass}>
            <input
              id="guest-count"
              name="guestCount"
              type="number"
              min="1"
              value={formData.guestCount}
              onChange={updateField}
              placeholder="مثال: 150"
              className="w-full bg-transparent text-right text-white placeholder:text-white/65 outline-none"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mr-auto mt-6 block h-12 w-full rounded-full bg-[#a65d69] px-8 text-base text-white transition hover:bg-[#954b59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-[242px] 2xl:mt-auto"
      >
        {searchMode === "complete" ? "ابدأ تجهيز مناسبتك" : "بحث"}
      </button>
    </form>
  );
}

export default HeroSearchForm;
