import usePageAssets from "../hooks/usePageAssets";

const STYLESHEETS = ["/css/coming-soon.css", "/css/light-theme.css"] as const;

export default function TeamMissionPage() {
  const assetError = usePageAssets({
    title: "ماموریت ۰۳ – شورای بحران ۲۰۵۰ | به‌زودی",
    stylesheets: STYLESHEETS,
  });

  return (
    <>
      {assetError && <p className="page-load-error" role="alert">{assetError}</p>}
      <header className="topbar">
        <a className="back-link" href="/" aria-label="بازگشت به صفحه اصلی">
          <span aria-hidden="true">←</span> بازگشت به خانه
        </a>
        <span className="mission-label">ماموریت ۰۳ · گروهی</span>
      </header>
      <main className="coming-soon">
        <div className="mission-icon" aria-hidden="true">👥</div>
        <p className="eyebrow">CRISIS COUNCIL · MISSION 03</p>
        <span className="status">COMING SOON</span>
        <h1>شورای بحران ۲۰۵۰</h1>
        <p className="description">
          این مأموریت هنوز آماده‌ی اجرا نیست. تجربه‌ی گروهی شورای بحران در حال
          آماده‌سازی است تا بتوانید در یک تیم، اطلاعات را به اشتراک بگذارید و
          برای نجات شهر ۲۰۵۰ تصمیم‌های مشترک بگیرید.
        </p>
        <div className="feature-list" aria-label="قابلیت‌های در دست توسعه">
          <div className="feature"><span aria-hidden="true">🧩</span><span>تشکیل تیم و تقسیم نقش‌ها</span></div>
          <div className="feature"><span aria-hidden="true">🔄</span><span>همکاری و تبادل اطلاعات</span></div>
          <div className="feature"><span aria-hidden="true">🎯</span><span>تصمیم‌گیری گروهی در شرایط بحران</span></div>
        </div>
        <a className="home-button" href="/">بازگشت به صفحه اصلی</a>
      </main>
    </>
  );
}
