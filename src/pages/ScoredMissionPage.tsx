import usePageAssets from "../hooks/usePageAssets";
import { invokeLegacyHandler } from "../lib/legacyHandlers";
import "../styles/mission-pages.css";

const STYLESHEETS = ["/css/scored.css", "/css/light-theme.css"] as const;
const SCRIPTS = ["/js/api.js", "/js/scored.js"] as const;

export default function ScoredMissionPage() {
  const assetError = usePageAssets({
    title: "ماموریت ۰۱ – چالش قهرمان مناطق",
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
        <div className="mission-badge mission-badge-scored">ماموریت ۰۱ - سناریو امتیازی</div>
        <div className="timer-bar"><span className="timer-dot" /><span id="game-timer-display">۰۳:۰۰</span></div>
      </header>

      <section id="screen-intro" className="screen active scored-screen-intro">
        <div className="intro-wrap">
          <img className="scored-intro-image" src="/assets/scored.webp" alt="" aria-hidden="true" />
          <div className="intro-icon">🏆</div>
          <div className="intro-eyebrow">ماموریت ۰۱ - سناریو امتیازی</div>
          <h1 className="intro-title">چالش قهرمان مناطق</h1>
          <p className="intro-desc">
            شهر ۲۰۵۰ به ۸ مأمور ماهر نیاز دارد. تو باید ۸ منطقه را فتح کنی. در هر
            منطقه یک مینی‌گیم ۳ دقیقه‌ای داری. سرعت و دقتت امتیازت را می‌سازند.
          </p>

          <div className="rules-grid">
            <div className="rule-card"><span className="icon">⏱</span><h4>زمان محدود</h4><p>هر اتاق دقیقاً ۳ دقیقه. بعد از آن امتیازت ثبت می‌شود.</p></div>
            <div className="rule-card"><span className="icon">🎯</span><h4>دقت مهم‌تر</h4><p>جواب درست امتیاز بالاتری از سرعت صرف دارد.</p></div>
            <div className="rule-card"><span className="icon">📊</span><h4>رتبه‌بندی ملی</h4><p>امتیازت با دانش‌آموزان سمپاد سراسر کشور مقایسه می‌شود.</p></div>
            <div className="rule-card"><span className="icon">🗺</span><h4>ترتیب آزاد</h4><p>از هر اتاقی می‌توانی شروع کنی.</p></div>
          </div>

          <button
            className="start-btn btn-start-tt"
            type="button"
            onClick={() => invokeLegacyHandler("showScreen", "screen-rooms")}
          >
            ▶ شروع ماموریت
            <span className="start-tooltip">آماده ماموریت هستی؟ بزن بریم 🚀</span>
          </button>
        </div>
      </section>

      <section id="screen-rooms" className="screen">
        <div className="rooms-screen">
          <div className="rooms-header">
            <h2>انتخاب منطقه</h2>
            <p>روی هر منطقه کلیک کن تا مینی‌گیم آن شروع شود</p>
          </div>
          <div className="progress-line" id="progress-line" />
          <div className="rooms-list" id="rooms-list" />
          <div className="scored-finish">
            <button
              className="btn-gold"
              id="finish-all-btn"
              type="button"
              onClick={() => invokeLegacyHandler("showResults")}
            >
              مشاهده کارنامه نهایی →
            </button>
          </div>
        </div>
      </section>

      <section id="screen-game" className="screen">
        <div className="game-screen">
          <div className="game-header">
            <div className="game-title-group"><h2 id="game-room-name">اتاق منطق</h2><p id="game-room-field">استدلال منطقی-ریاضی</p></div>
            <div className="game-timer-box" id="game-timer-box">03:00</div>
          </div>
          <div className="game-area">
            <div className="game-question" id="game-question" />
            <div className="options-grid" id="options-grid" />
            <div className="game-feedback" id="game-feedback" />
          </div>
          <div className="scored-question-footer">
            <div>سوال <span id="q-current">1</span> از <span id="q-total">3</span></div>
            <button className="next-btn" id="next-btn" type="button" onClick={() => invokeLegacyHandler("nextQuestion")}>
              سوال بعدی ←
            </button>
          </div>
        </div>
      </section>

      <section id="screen-results" className="screen">
        <div className="result-screen">
          <div className="result-hero">
            <span className="result-trophy">🏅</span>
            <span className="result-score" id="final-score">۰</span>
            <div className="result-score-label">امتیاز کل از ۱۰۰۰</div>
            <div className="result-rank" id="final-rank">رتبه محاسبه می‌شود...</div>
          </div>
          <div className="skills-breakdown">
            <h3>📊 کارنامه مهارتی — نمره در برابر میانگین کشوری سمپاد</h3>
            <div id="skills-list" />
          </div>
          <div className="suggestion-card">
            <h3>🎯 رشته‌های پیشنهادی بر اساس عملکرد</h3>
            <div id="suggestions-list" />
          </div>
          <div className="action-row">
            <a href="/pages/analytical.html" className="btn-gold">🧠 ادامه: سناریو تحلیلی</a>
            <a href="/" className="btn-ghost">← بازگشت به خانه</a>
          </div>
        </div>
      </section>
    </>
  );
}
