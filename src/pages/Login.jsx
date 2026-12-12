import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiAlertCircle, FiCheckCircle, FiChevronRight, FiCircle, FiEye, FiEyeOff } from "react-icons/fi";

const slides = [
  {
    image: "/images/sinein.png",
    title: "كل ما تحتاجه لمناسبتك في مكان واحد!",
    description: "من الفكرة الأولى إلى أجمل التفاصيل، اكتشف خيارات تصنع من مناسبتك ذكرى لا تُنسى.",
  },
  {
    image: "/images/sinein.png",
    title: "كل ما تحتاجه لمناسبتك في مكان واحد!",
    description: "من الفكرة الأولى إلى أجمل التفاصيل، اكتشف خيارات تصنع من مناسبتك ذكرى لا تُنسى.",
  },
  {
    image: "/images/sinein.png",
    title: "كل ما تحتاجه لمناسبتك في مكان واحد!",
    description: "من الفكرة الأولى إلى أجمل التفاصيل، اكتشف خيارات تصنع من مناسبتك ذكرى لا تُنسى.",
  },
];

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState(() => window.location.hash === "#signup" ? "signup" : window.location.hash === "#forgot-password" ? "forgot" : window.location.hash === "#verify-account" ? "verify" : window.location.hash === "#verify-email" ? "verify-email" : window.location.hash === "#reset-password" ? "reset-password" : "login");
  const [activeSlide, setActiveSlide] = useState(2);
  const [language, setLanguage] = useState("ar");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const otpRefs = useRef([]);
  const passwordChecks = [
    { label: "8 أحرف على الأقل", valid: newPassword.length >= 8 },
    { label: "حرف كبير وحرف صغير", valid: /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword) },
    { label: "رقم واحد على الأقل", valid: /\d/.test(newPassword) },
    { label: "رمز خاص مثل @ أو #", valid: /[^A-Za-z0-9]/.test(newPassword) },
  ];
  const canSavePassword = passwordChecks.every((check) => check.valid) && newPassword === confirmPassword;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const syncMode = () => {
      const hash = window.location.hash;
      setMode(hash === "#signup" ? "signup" : hash === "#forgot-password" ? "forgot" : hash === "#verify-account" ? "verify" : hash === "#verify-email" ? "verify-email" : hash === "#reset-password" ? "reset-password" : hash === "#reset-success" ? "reset-success" : hash === "#success" ? "success" : "login");
    };
    window.addEventListener("hashchange", syncMode);
    return () => window.removeEventListener("hashchange", syncMode);
  }, []);

  useEffect(() => {
    if ((mode !== "verify" && mode !== "verify-email") || secondsLeft === 0) return undefined;
    const timer = window.setTimeout(() => setSecondsLeft((seconds) => Math.max(0, seconds - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [mode, secondsLeft]);

  function handleSubmit(event) {
    event.preventDefault();
    if (mode === "verify") {
      window.sessionStorage.setItem("qaati-demo-user", "true");
      window.location.hash = "#success";
      setMode("success");
      return;
    }
    if (mode === "verify-email") {
      window.location.hash = "#reset-password";
      setMode("reset-password");
      return;
    }
    if (mode === "signup") {
      setOtp(["", "", "", "", "", ""]);
      setSecondsLeft(45);
      window.location.hash = "#verify-account";
      setMode("verify");
      return;
    }
    if (mode === "forgot") {
      setOtp(["", "", "", "", "", ""]);
      setSecondsLeft(50);
      window.location.hash = "#verify-email";
      setMode("verify-email");
      return;
    }
    if (mode === "reset-password") {
      savePassword();
      return;
    }
    window.sessionStorage.setItem("qaati-demo-user", "true");
    navigate("/");
  }

  function savePassword() {
    if (!canSavePassword) return;
    setPassword(newPassword);
    window.history.replaceState(null, "", `${window.location.pathname}#reset-success`);
    setMode("reset-success");
  }

  function updateOtp(index, value) {
    const digit = value.replace(/\D/g, "").slice(-1);
    setOtp((current) => current.map((item, itemIndex) => itemIndex === index ? digit : item));
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  }

  function resendCode() {
    if (secondsLeft > 0) return;
    setSecondsLeft(mode === "verify-email" ? 50 : 45);
    setOtp(["", "", "", "", "", ""]);
    otpRefs.current[0]?.focus();
  }

  return (
    <main
      dir="rtl"
      className="relative min-h-screen w-full overflow-x-hidden bg-white p-4 text-black sm:p-8 xl:p-8 2xl:p-[60px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[700px] w-[900px] bg-[radial-gradient(ellipse_at_top_right,#f7dcdc_0%,#fbeee9_35%,transparent_70%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0"
        width="520"
        height="460"
        viewBox="0 0 520 460"
        fill="none"
      >
        <path d="M470 0C330 60 10 160 40 460" stroke="white" strokeWidth="1.5" />
        <path d="M520 0C380 80 150 200 200 460" stroke="white" strokeWidth="1.5" />
        <path d="M420 0C260 40 -20 180 10 440" stroke="white" strokeWidth="1.5" opacity=".7" />
      </svg>

      <div className="relative flex flex-col gap-6 sm:gap-8 xl:min-h-[680px] xl:flex-row xl:gap-6 2xl:min-h-[720px] 2xl:gap-[60px]">
        <section className="flex w-full shrink-0 flex-col justify-start gap-6 xl:justify-start xl:gap-8 xl:min-h-[680px] xl:w-[42%] 2xl:min-h-[720px] 2xl:w-[728px]">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/"
              className="flex h-12 w-[140px] items-center justify-center gap-[8px] rounded-[36px] bg-[#A65D69] p-3 text-sm text-white transition hover:bg-[#914957] sm:w-[165px] sm:gap-[10px] sm:text-base"
            >
              <span className="whitespace-nowrap">العودة للرئيسية</span>
              <FiChevronRight className="h-5 w-5 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setLanguage((current) => (current === "ar" ? "en" : "ar"))}
              className="relative flex h-12 w-[76px] items-center rounded-[36px] border border-[#2b2b2b] bg-[#1c1c1c] px-[5px] py-1 sm:w-[84px]"
              aria-label="تغيير اللغة"
            >
              <span
                className={`absolute top-1 flex h-10 w-10 items-center justify-center rounded-full bg-white text-base text-[#A65D69] transition-all duration-300 ${
                  language === "ar" ? "right-[5px]" : "right-[31px] sm:right-[39px]"
                }`}
              >
                {language === "ar" ? "ع" : "EN"}
              </span>
              <span
                className={`absolute text-sm text-white/80 transition-all duration-300 ${
                  language === "ar" ? "left-[12px]" : "right-[12px]"
                }`}
              >
                {language === "ar" ? "EN" : "ع"}
              </span>
            </button>
          </div>

          {mode === "success" || mode === "reset-success" ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <img src="/images/Frame 2147227315.png" alt="تم بنجاح" className="h-[200px] w-[200px] rounded-full object-contain" />
              <h1 className="mt-6 w-full text-center text-2xl font-bold leading-9 sm:mt-8 sm:text-[32px] sm:leading-[48px]">{mode === "reset-success" ? "تم تغيير كلمة المرور بنجاح" : "تم تفعيل حسابك بنجاح!"}</h1>
              <p className="mt-3 w-full text-center text-base leading-6">{mode === "reset-success" ? "يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة." : "أهلًا بك في قاعاتي، ابدأ تجهيز مناسبتك أو استكشف الخدمات المتاحة."}</p>
              {mode === "reset-success" ? (
                <button type="button" onClick={() => { window.location.hash = "#login"; setMode("login"); }} className="mt-10 flex h-[54px] min-h-[54px] w-full items-center justify-center rounded-[999px] bg-[#A65D69] p-3 text-base font-semibold text-white transition hover:opacity-90">تسجيل الدخول</button>
              ) : (
                <>
                  <button type="button" onClick={() => navigate("/")} className="mt-10 flex h-[54px] min-h-[54px] w-full items-center justify-center rounded-[999px] bg-[#A65D69] p-3 text-base font-semibold text-white transition hover:opacity-90">ابدأ تجهيز مناسبتك</button>
                  <button type="button" onClick={() => navigate("/")} className="mt-4 flex h-[54px] min-h-[54px] w-full items-center justify-center rounded-[999px] border border-[#ddd] bg-white p-3 text-base font-semibold text-black transition hover:bg-gray-50">استكشف الخدمات</button>
                </>
              )}
            </div>
          ) : <form onSubmit={handleSubmit} className="flex flex-col">
            <h1 className="min-h-[42px] text-right text-[26px] font-bold leading-tight sm:h-[52px] sm:text-[32px] sm:leading-none">
              {mode === "verify" ? "تأكيد رقم الجوال" : mode === "verify-email" ? "أدخل رمز التحقق" : mode === "reset-password" ? "كلمة مرور جديدة" : mode === "signup" ? "إنشاء حساب جديد" : mode === "forgot" ? "نسيت كلمة المرور؟" : "مرحبًا بعودتك!"}
            </h1>
            <p className="mt-3 text-right text-base leading-6">
              {mode === "verify"
                ? "أدخل الرمز المكوّن من 6 أرقام الذي أرسلناه إلى رقم الجوال +966 ••••• ••423 لتفعيل حسابك."
                : mode === "verify-email"
                ? `أرسلنا رمزًا مكوّنًا من 6 أرقام إلى البريد الإلكتروني ${email.replace(/^(.{2}).*(@.*)$/, "$1•••••$2")} لإعادة تعيين كلمة المرور.`
                : mode === "reset-password"
                ? "اختر كلمة مرور قوية لم تستخدمها من قبل."
                : mode === "signup"
                ? "انضم إلينا وابدأ رحلتك في تجهيز مناسبتك، واكتشف الخدمات والباقات المناسبة لك في مكان واحد."
                : mode === "forgot"
                ? "أدخل البريد الإلكتروني المسجل في حسابك، وسنرسل لك رمزًا لإعادة تعيين كلمة المرور."
                : "سجّل دخولك لمتابعة مناسبتك وإدارة حجوزاتك والوصول إلى جميع خدماتك بسهولة."}
            </p>

            {mode === "reset-password" ? (
              <>
                <label htmlFor="new-password" className="mt-[34px] text-right text-base leading-6">
                  كلمة المرور الجديدة <span className="text-[#A65D69]">*</span>
                </label>
                <div className="mt-[18px] flex h-[54px] w-full items-center justify-between rounded-[999px] border border-[#ddd] bg-white px-4 py-[10px] focus-within:border-[#A65D69]">
                  <input id="new-password" name="newPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="أدخل كلمة مرور جديدة" required className="h-full min-w-0 flex-1 bg-transparent text-right text-base outline-none placeholder:text-gray-400" />
                  <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"} className="shrink-0 text-[#718096]">
                    {showPassword ? <FiEye className="h-6 w-6" /> : <FiEyeOff className="h-6 w-6" />}
                  </button>
                </div>
                <label htmlFor="confirm-password" className="mt-[26px] text-right text-base leading-6">
                  تأكيد كلمة المرور <span className="text-[#A65D69]">*</span>
                </label>
                <div className="mt-[18px] flex h-[54px] w-full items-center justify-between rounded-[999px] border border-[#ddd] bg-white px-4 py-[10px] focus-within:border-[#A65D69]">
                  <input id="confirm-password" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="أعد إدخال كلمة المرور" required className="h-full min-w-0 flex-1 bg-transparent text-right text-base outline-none placeholder:text-gray-400" />
                  <button type="button" onClick={() => setShowConfirmPassword((visible) => !visible)} aria-label={showConfirmPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"} className="shrink-0 text-[#718096]">
                    {showConfirmPassword ? <FiEye className="h-6 w-6" /> : <FiEyeOff className="h-6 w-6" />}
                  </button>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-y-2 rounded-2xl bg-[#F8F9FA] px-4 py-3 text-sm">
                  {passwordChecks.map(({ label, valid }) => {
                    const CheckIcon = valid ? FiCheckCircle : FiCircle;
                    return <span key={label} className={`flex items-center gap-2 ${valid ? "text-[#16834A]" : "text-gray-500"}`}><CheckIcon className="h-4 w-4 shrink-0" />{label}</span>;
                  })}
                </div>
                <button type="button" onClick={savePassword} disabled={!canSavePassword} className="mt-6 flex h-[54px] min-h-[54px] w-full items-center justify-center rounded-[999px] bg-[#A65D69] p-3 text-base font-semibold text-white transition enabled:hover:opacity-90 disabled:opacity-50">
                  حفظ كلمة المرور
                </button>
              </>
            ) : mode === "verify" || mode === "verify-email" ? (
              <>
                <div className="mt-[34px] flex items-center justify-between text-base leading-6">
                  <label htmlFor="otp-0" className="text-right">
                    رمز التحقق <span className="text-[#A65D69]">*</span>
                  </label>
                  <button type="button" onClick={() => { window.location.hash = mode === "verify" ? "#signup" : "#forgot-password"; }} className="text-[#A65D69]">{mode === "verify" ? "تعديل الرقم" : "تغيير البريد"}</button>
                </div>
                <div dir="ltr" className="mt-[18px] grid grid-cols-6 gap-2 sm:gap-3 lg:gap-5">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(element) => { otpRefs.current[index] = element; }}
                      id={`otp-${index}`}
                      aria-label={`رقم ${index + 1} من رمز التحقق`}
                      inputMode="numeric"
                      autoComplete={index === 0 ? "one-time-code" : "off"}
                      maxLength={1}
                      value={digit}
                      onChange={(event) => updateOtp(index, event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Backspace" && !digit && index > 0) otpRefs.current[index - 1]?.focus();
                      }}
                      className={`h-16 min-w-0 rounded-[16px] border-2 text-center text-xl outline-none transition focus:border-[#A65D69] sm:h-20 sm:rounded-[24px] sm:text-2xl ${digit ? "border-[#A65D69] bg-[#f5ebed] text-[#A65D69]" : "border-[#ddd] bg-white"}`}
                    />
                  ))}
                </div>
                {secondsLeft === 0 ? (
                  <p role="status" className="mt-4 flex h-11 w-full items-center gap-2 rounded-2xl bg-[#FDF6E8] px-4 py-3 text-right text-sm leading-5 text-[#292323]">
                    <FiAlertCircle className="h-4 w-4 shrink-0 text-[#C59B42]" />
                    <span>انتهت صلاحية الرمز. اطلب رمزًا جديدًا للمتابعة.</span>
                  </p>
                ) : null}
                <div className="mt-5 flex items-center justify-between text-base leading-6">
                  <span className="text-gray-500">لم يصلك الرمز؟</span>
                  {secondsLeft > 0 ? (
                    <span className="text-gray-500">إعادة الإرسال خلال <bdi className="text-[#A65D69]">00:{String(secondsLeft).padStart(2, "0")}</bdi></span>
                  ) : (
                    <button type="button" onClick={resendCode} className="text-[#A65D69]">إرسال رمز جديد</button>
                  )}
                </div>
                <button type="submit" disabled={otp.some((digit) => !digit) || secondsLeft === 0} className="mt-[26px] flex h-[54px] min-h-[54px] w-full items-center justify-center rounded-[999px] bg-[#A65D69] p-3 text-base font-semibold text-white transition enabled:hover:opacity-90 disabled:opacity-50">
                  {mode === "verify" ? "تأكيد الرمز" : "متابعة"}
                </button>
              </>
            ) : mode === "signup" && (
              <div className="mt-[34px] grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6">
                <div className="flex flex-col">
                  <label htmlFor="signup-first-name" className="text-right text-base leading-6">
                    الاسم الأول <span className="text-[#A65D69]">*</span>
                  </label>
                  <input id="signup-first-name" name="firstName" autoComplete="given-name" placeholder="ادخل الاسم الأول" required className="mt-[18px] h-[54px] w-full rounded-[999px] border border-[#ddd] bg-white px-4 py-[10px] text-right text-base shadow-sm outline-none placeholder:text-gray-400 focus:border-[#A65D69]" />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="signup-last-name" className="text-right text-base leading-6">
                    الاسم الثاني <span className="text-[#A65D69]">*</span>
                  </label>
                  <input id="signup-last-name" name="lastName" autoComplete="family-name" placeholder="ادخل الاسم الثاني" required className="mt-[18px] h-[54px] w-full rounded-[999px] border border-[#ddd] bg-white px-4 py-[10px] text-right text-base shadow-sm outline-none placeholder:text-gray-400 focus:border-[#A65D69]" />
                </div>
              </div>
            )}

            {mode !== "verify" && mode !== "verify-email" && mode !== "reset-password" && <label htmlFor="login-email" className={`${mode === "signup" ? "mt-[26px]" : "mt-[34px]"} text-right text-base leading-6`}>
              البريد الإلكتروني <span className="text-[#A65D69]">*</span>
            </label>}
            {mode !== "verify" && mode !== "verify-email" && mode !== "reset-password" && <input id="login-email" name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ادخل بريدك الإلكتروني" required className="mt-[18px] h-[54px] w-full rounded-[999px] border border-[#ddd] bg-white px-4 py-[10px] text-left text-base shadow-sm outline-none placeholder:text-gray-400 focus:border-[#A65D69]" dir="ltr" />}

            {mode === "signup" && (
              <>
                <label htmlFor="signup-phone" className="mt-[26px] text-right text-base leading-6">
                  رقم الجوال <span className="text-[#A65D69]">*</span>
                </label>
                <input id="signup-phone" name="phone" type="tel" autoComplete="tel" placeholder="+966 33001 44423" required className="mt-[18px] h-[54px] w-full rounded-[999px] border border-[#ddd] bg-white px-4 py-[10px] text-left text-base shadow-sm outline-none placeholder:text-gray-400 focus:border-[#A65D69]" dir="ltr" />
              </>
            )}

            {mode !== "verify" && mode !== "verify-email" && mode !== "forgot" && mode !== "reset-password" && <label htmlFor="login-password" className="mt-[26px] text-right text-base leading-6">
              كلمة المرور <span className="text-[#A65D69]">*</span>
            </label>}
            {mode !== "verify" && mode !== "verify-email" && mode !== "forgot" && mode !== "reset-password" && <div className="mt-[18px] flex h-[54px] w-full items-center justify-between rounded-[999px] border border-[#ddd] bg-white px-4 py-[10px] shadow-sm focus-within:border-[#A65D69]">
              <input id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="ادخل كلمة المرور" required className="h-full min-w-0 flex-1 bg-transparent text-right text-base outline-none placeholder:text-gray-400" />
              <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"} className="shrink-0">
                {showPassword ? <FiEye className="h-6 w-6" /> : <FiEyeOff className="h-6 w-6" />}
              </button>
            </div>}

            {mode === "login" && <a href="#forgot-password" className="mt-5 w-[126px] self-end text-left text-base leading-6 text-[#A65D69]">نسيت كلمة المرور؟</a>}

            {mode !== "verify" && mode !== "verify-email" && mode !== "reset-password" && <button type="submit" className={`${mode === "signup" ? "mt-[26px]" : "mt-[34px]"} flex h-[54px] w-full items-center justify-center gap-2 rounded-[50px] bg-[#A65D69] p-3 text-base font-semibold text-white transition hover:opacity-90`}>
              {mode === "signup" ? "أنشئ حساب" : mode === "forgot" ? "إرسال رمز التحقق" : mode === "reset-password" ? "تغيير كلمة المرور" : "تسجيل الدخول"}
            </button>}
          </form>}

          {mode !== "success" && mode !== "reset-success" && <p className={`w-full text-base leading-6 ${mode === "signup" ? "mt-[-16px] text-center" : "text-right"}`}>
            {mode === "verify" || mode === "verify-email" ? <>تواجه مشكلة؟ <a href="#support" className="text-[#A65D69]">تواصل مع الدعم</a></> : mode === "forgot" || mode === "reset-password" ? <>تذكرت كلمة المرور؟ <a href="#login" className="text-[#A65D69]">تسجيل الدخول</a></> : <>{mode === "signup" ? "لديك حساب بالفعل؟ " : "ليس لديك حساب؟ "}<a href={mode === "signup" ? "#login" : "#signup"} className="text-[#A65D69]">{mode === "signup" ? "تسجيل الدخول" : "أنشئ حساب جديد"}</a></>}
          </p>}
        </section>

        <section className="relative h-[380px] min-h-[380px] w-full flex-1 overflow-hidden rounded-[24px] bg-[#4a2a35] sm:h-[460px] sm:min-h-[460px] sm:rounded-[32px] xl:h-[680px] xl:min-h-[680px] xl:w-auto 2xl:h-[720px] 2xl:min-h-[720px]">
          {slides.map((slide, index) => (
            <img
              key={index}
              src={slide.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                index === activeSlide ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          <div className="absolute inset-x-0 bottom-0 h-[360px] bg-gradient-to-t from-[#4a2a35] via-[#4a2a35]/80 to-transparent" />

          <div className="absolute inset-x-0 bottom-10 flex flex-col items-center px-6 text-center text-white">
            <h2 className="w-full max-w-[722px] text-[24px] font-semibold leading-9 sm:text-[28px] sm:leading-[44px] xl:text-[32px] xl:leading-[52px]">
              {mode === "signup" ? "جاهز لتطوير مهاراتك؟" : slides[activeSlide].title}
            </h2>
            <p className="mt-2 w-full max-w-[722px] text-base leading-6 sm:mt-3 sm:text-lg sm:leading-7 xl:text-xl xl:leading-[31px]">
              {mode === "signup"
                ? "انضم إلى أفضل الدورات المعتمدة في الإطفاء، السلامة، الصحة المهنية، والأمن الصناعي."
                : slides[activeSlide].description}
            </p>

            <div className="mt-8 flex items-center gap-3">
              {slides.map((slide, index) => (
                <button
                  key={`${slide.title}-${index}`}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`الشريحة ${index + 1}`}
                  aria-pressed={index === activeSlide}
                  className={`h-4 w-4 rounded-full transition ${
                    index === activeSlide ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
