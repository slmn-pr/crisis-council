import usePageAssets from "../hooks/usePageAssets";
import { invokeLegacyHandler } from "../lib/legacyHandlers";
import "../styles/mission-pages.css";

const STYLESHEETS = ["/css/analytical.css", "/css/light-theme.css"] as const;
const SCRIPTS = ["/js/api.js", "/js/analytical.js"] as const;
const needs = [
  ["💪", "قدرت", "رقابت، تسلط، موفقیت"],
  ["🕊", "آزادی", "خودمختاری، انتخاب، استقلال"],
  ["❤️", "عشق و تعلق", "کار تیمی، ارتباط، همکاری"],
  ["🎮", "تفریح", "کنجکاوی، لذت، اکتشاف"],
  ["🏠", "بقا و امنیت", "ثبات، ساختار، مطمئن بودن"],
];

export default function AnalyticalMissionPage() {
  const assetError = usePageAssets({
    title: "ماموریت ۰۲ – مسیرهای نجات",
    stylesheets: STYLESHEETS,
    scripts: SCRIPTS,
    requiresLogin: true,
  });

  return (
    <>
      {assetError && <p className="page-load-error" role="alert">{assetError}</p>}
      <header className="topbar">
        <a href="/" className="back-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 12 12 3l9 9M9 21v-9h6v9M5 10v11h14V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          بازگشت به خانه
        </a>
        <div className="mission-badge">ماموریت ۰۲ · تحلیلی</div>
        <div className="analytical-scenario-counter">سناریو <span id="sc-num">۱</span> از <span id="sc-total">۵</span></div>
      </header>

      <section id="screen-intro" className="screen active">
        <div className="intro-wrap">
          <span className="intro-icon">🧠</span>
          <div className="intro-eyebrow">ماموریت ۰۲ · سناریو تحلیلی</div>
          <h1 className="intro-title">مسیرهای نجات</h1>
          <p className="intro-desc">
            هیچ جواب درست یا غلطی وجود ندارد.
            فقط <strong className="analytical-highlight">انتخاب کن</strong> — انتخاب‌هایت الگوی تفکرت را آشکار می‌کنند.
            ما ۵ نیاز روان‌شناختی اساسی را در تو می‌سنجیم.
          </p>
          <div className="needs-grid">
            {needs.map(([icon, title, description]) => (
              <div className="need-card" key={title}>
                <span className="ico">{icon}</span><h4>{title}</h4><p>{description}</p>
              </div>
            ))}
          </div>
          <button className="start-btn btn-start-tt" type="button" onClick={() => invokeLegacyHandler("showScreen", "screen-scenario")}>
            ▶ شروع تحلیل
            <span className="start-tooltip">آماده‌ای؟ بزن بریم 🚀</span>
          </button>
        </div>
      </section>

      <section id="screen-scenario" className="screen">
        <div className="scenario-wrap">
          <div className="scenario-header">
            <div className="scenario-meta"><h2 id="sc-title">اتاق منطق</h2><p id="sc-field">منطقه ۱ از ۵</p></div>
            <div className="progress-dots" id="progress-dots" />
          </div>
          <div className="scenario-card">
            <div className="scenario-scene">
              <span className="scene-badge" id="scene-badge">ZONE_01 · LOGIC_CHAMBER</span>
              <span className="scene-emoji" id="scene-emoji">🧮</span>
              <h3 className="scene-title" id="scene-title" />
              <p className="scene-story" id="scene-story" />
              <div className="scene-question" id="scene-question" />
            </div>
            <div className="paths-wrap">
              <div className="paths-title">مسیر پیشنهادی خود را انتخاب کن</div>
              <div id="paths-container" />
            </div>
          </div>
        </div>
      </section>

      <section id="screen-result" className="screen">
        <div className="result-wrap">
          <div className="profile-hero">
            <span className="profile-icon" id="r-icon">🔬</span>
            <div className="profile-title-label">نیمرخ روان‌شناختی شما</div>
            <h2 className="profile-title" id="r-title">تحلیلگر مستقل</h2>
            <div className="profile-type" id="r-type">Analytical Independent</div>
            <p className="profile-desc" id="r-desc" />
          </div>
          <div className="competency-grid">
            <div className="comp-card"><h4>شایستگی‌های اصلی</h4><div id="comp-list" /></div>
            <div className="comp-card"><h4>سبک تفکر غالب</h4><div id="thinking-list" /></div>
          </div>
          <div className="needs-analysis"><h3>🧬 تحلیل ۵ نیاز اساسی (بر اساس تئوری انتخاب)</h3><div id="needs-list" /></div>
          <div className="insight-box"><h3>📌 تفسیر تخصصی</h3><div id="insight-text" /></div>
          <div className="suggest-card"><h3>🎯 رشته‌های پیشنهادی (تطابق شایستگی)</h3><div id="suggest-list" /></div>
          <div className="action-row">
            <a href="/pages/team.html" className="btn-cyan">👥 ادامه: سناریو گروهی</a>
            <a href="/" className="btn-ghost">← بازگشت به خانه</a>
          </div>
        </div>
      </section>
    </>
  );
}
