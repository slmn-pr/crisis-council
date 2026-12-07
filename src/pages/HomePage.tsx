import { useEffect, useRef, useState } from "react";
import usePageAssets from "../hooks/usePageAssets";
import "../styles/home.css";

const HOME_STYLES = ["/css/index.css", "/css/light-theme.css"] as const;

const missions = [
  {
    href: "/pages/scored.html",
    color: "gold",
    number: "ماموریت ۰۱",
    icon: "🏆",
    type: "امتیازی · رقابتی",
    name: "چالش قهرمان مناطق",
    description: "۸ اتاق، ۸ مینی‌گیم، ۳ دقیقه برای هر اتاق. رتبه‌ات را در برابر دانش‌آموزان سراسر کشور ببین. سرعت و دقت تو مهارت‌هایت را آشکار می‌کند.",
    meta: ["⏱ ۲۴ دقیقه", "🎯 ۸ مهارت", "📊 رتبه‌بندی ملی"],
  },
  {
    href: "/pages/analytical.html",
    color: "cyan",
    number: "ماموریت ۰۲",
    icon: "🧠",
    type: "تحلیلی · شخصی",
    name: "مسیرهای نجات",
    description: "همان ۸ اتاق، اما این بار تو مسیر را انتخاب می‌کنی. هر انتخاب یک داده‌ی روان‌شناختی است. بدون رتبه، فقط خودشناسی عمیق.",
    meta: ["⏱ ۳۵ دقیقه", "🧬 نیمرخ شایستگی", "🎯 تحلیل نیازها"],
  },
  {
    href: "/pages/team.html",
    color: "purple",
    number: "ماموریت ۰۳",
    icon: "👥",
    type: "گروهی · آنلاین",
    name: "شورای بحران ۲۰۵۰",
    description: "با ۳ مأمور دیگر از سراسر کشور، کد ۱۶ رقمی را بازسازی کن. نقش طبیعیت در تیم آشکار می‌شود.",
    meta: ["⏱ ۳۰ دقیقه", "👥 تیم ۴ نفره", "🎭 نقش‌های تیمی"],
  },
];

const rooms = [
  ["🧮", "اتاق منطق", "رمزگشایی پازل‌های دیجیتال و سودوکوهای لیزری", "ریاضی و کامپیوتر"],
  ["🧪", "اتاق بایو", "ترکیب مواد در آزمایشگاه برای ساخت پادزهر", "تجربی و پزشکی"],
  ["📈", "اتاق بازار", "مدیریت یک شرکت بحران‌زده در ۱۰ حرکت", "انسانی و مدیریت"],
  ["🎨", "اتاق آتلیه", "بازسازی یک اثر هنری با کدهای رنگی", "هنر و معماری"],
  ["🎖", "اتاق فرماندهی", "اولویت‌بندی نجات شهروندان در بحران", "مدیریت و عمومی"],
  ["🔧", "اتاق کارگاه", "مونتاژ پهپاد امدادی با قطعات مجازی", "فنی و مهندسی"],
  ["🗣", "اتاق ارتباطات", "متقاعدسازی ربات نگهبان با انتخاب دیالوگ", "انسانی و حقوقی"],
  ["🧩", "اتاق معما", "حل اتاق فرار کاملاً انتزاعی", "نخبگانی و عمومی"],
];

const steps = [
  ["۱", "بازی سناریوهای سه‌گانه", "هر سه ماموریت را بازی کن. هر کدام یک بُعد متفاوت از شخصیت و استعداد تو را می‌سنجد."],
  ["۲", "ثبت خودکار داده‌های رفتاری", "هر انتخاب، هر توقف، هر مسیری که می‌روی — داده‌ای ارزشمند برای تحلیل روان‌شناختی است."],
  ["۳", "دریافت گزارش سه‌گانه", "کارنامه امتیازی + نیمرخ شایستگی‌ها + عملکرد تیمی — در یک داشبورد یکپارچه."],
  ["۴", "پیشنهاد رشته تحصیلی", "بر اساس تطابق شایستگی‌هایت با هر رشته، بهترین انتخاب‌ها با درصد تطابق پیشنهاد می‌شوند."],
];

function toPersian(value: number): string {
  return String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
}

function startStarfield(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  let width = 0;
  let height = 0;
  let frame = 0;
  let stars: Array<{ x: number; y: number; radius: number; alpha: number; speed: number; pulse: number }> = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    stars = Array.from({ length: 160 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.3 + 0.05,
      pulse: Math.random() * Math.PI * 2,
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    for (const star of stars) {
      star.pulse += 0.02;
      const alpha = (Math.sin(star.pulse) * 0.3 + 0.6) * star.alpha;
      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(0,119,182,${alpha * 0.6})`;
      context.fill();
      star.y -= star.speed;
      if (star.y < 0) {
        star.y = height;
        star.x = Math.random() * width;
      }
    }
    frame = window.requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
  return () => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    return startStarfield(canvas, context);
  }, []);

  return <canvas id="starfield" ref={canvasRef} aria-hidden="true" />;
}

function Countdown() {
  const [target] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
  });
  const [remaining, setRemaining] = useState(() => target - Date.now());

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, target - Date.now()));
    const interval = window.setInterval(update, 1000);
    update();
    return () => window.clearInterval(interval);
  }, [target]);

  const seconds = Math.floor(remaining / 1000);
  const values = [
    Math.floor(seconds / 86400),
    Math.floor((seconds % 86400) / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ];

  return (
    <div className="countdown-wrap" style={{ direction: "ltr" }}>
      {values.map((value, index) => (
        <div className="count-box" key={index}>
          <div className="count-num">
            {toPersian(value).padStart(2, "۰")}
          </div>
          <div className="count-label">{["روز", "ساعت", "دقیقه", "ثانیه"][index]}</div>
        </div>
      ))}
    </div>
  );
}

function HomePage() {
  const assetError = usePageAssets({
    title: "ماموریت آینده – عملیات نجات شهر ۲۰۵۰",
    stylesheets: HOME_STYLES,
  });

  return (
    <>
      <Starfield />
      {assetError && <p className="page-load-error" role="alert">{assetError}</p>}
      <div className="page-wrap">
        <nav style={{ direction: "ltr" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
            <img src="/assets/logo.webp" alt="لوگو سمپاد" className="site-logo" />
            <span className="nav-logo">MISSION 2050</span>
          </div>
          <div className="home-nav-links">
            <a href="/pages/scored.html" className="btn btn-outline">🏆 سناریو امتیازی</a>
            <a href="/pages/analytical.html" className="btn btn-outline">🧠 سناریو تحلیلی</a>
            <a href="/pages/team.html" className="btn btn-outline">👥 سناریو گروهی</a>
          </div>
        </nav>

        <section className="hero">
          <div className="alert-badge"><span className="blink" />هوش مصنوعی مرکزی در حال بحران است · شهر ۲۰۵۰ به مأموران نیاز دارد</div>
          <div className="hero-eyebrow" style={{ fontWeight: 700 }}>
            <strong>سازمان ملی استعدادهای درخشان – ۱۴۰۵</strong>
          </div>
          <h1 className="hero-title float">ماموریت آینده</h1>
          <div className="hero-subtitle">عملیات نجات شهر ۲۰۵۰</div>
          <p className="hero-desc">
            تو یک مأمور حرفه‌ای هستی. شهر هوشمند ۲۰۵۰ در بحران است. ۸ منطقه در
            خطر، ۳ نوع ماموریت، یک انتخاب مهم. برای انجام مأموریت آماده‌ای؟
          </p>
          <Countdown />
          <div className="cta-group">
            <a href="/pages/scored.html" className="btn btn-primary btn-start">
              ▶ شروع ماموریت
              <span className="start-tooltip">آماده‌ای؟ بزن بریم 🚀</span>
            </a>
            <a href="#missions" className="btn btn-primary">مشاهده سناریوها ↓</a>
          </div>
        </section>

        <div className="stats-bar">
          <div className="home-summary">
            <p>
              در نقش یک مأمور حرفه‌ای، مأموریت دارید شهر هوشمند ۲۰۵۰ را از بحرانی
              که یک هوش مصنوعی ایجاد کرده نجات دهید. در طول بازی، هر انتخاب شما
              استعدادها، شیوه تفکر و مناسب‌ترین مسیرهای تحصیلی‌تان را به‌صورت
              هوشمند شناسایی می‌کند. در پایان نیز با دریافت رتبه، نیمرخ شخصیتی و
              نقش تیمی خود، مسیر آینده‌تان را بهتر خواهید شناخت.
            </p>
          </div>
          <img src="/assets/bow.webp" width="200" alt="تصویر نمادین مأموریت نجات" loading="lazy" />
        </div>

        <section id="missions">
          <div className="home-section-heading">
            <div>
              <div className="section-tag">سه ماموریت · یک هدف</div>
              <h2 className="section-title">ماموریت خود را انتخاب کنید</h2>
              <p className="section-desc">
                هر سناریو یک بُعد از استعداد و شخصیت شما را می‌سنجد. برای یک هدایت
                تحصیلی کامل، هر سه را تجربه کنید.
              </p>
            </div>
            <img src="/assets/road.webp" width="250" alt="مسیرهای شهر هوشمند ۲۰۵۰" loading="lazy" />
          </div>
          <div className="missions-grid">
            {missions.map((mission) => (
              <a href={mission.href} className={`mission-card ${mission.color}`} key={mission.href}>
                <div className="mission-arrow">→</div>
                <span className="mission-num">{mission.number}</span>
                <span className="mission-icon">{mission.icon}</span>
                <span className={`mission-type type-${mission.color}`}>{mission.type}</span>
                <div className="mission-name">{mission.name}</div>
                <p className="mission-desc">{mission.description}</p>
                <div className="mission-meta">
                  {mission.meta.map((item) => <span key={item}>{item}</span>)}
                </div>
              </a>
            ))}
          </div>
        </section>

        <div className="divider" />

        <section>
          <div className="section-tag">نقشه شهر ۲۰۵۰</div>
          <div className="home-room-heading">
            <h2 className="section-title">۸ منطقه در انتظار مأمور</h2>
            <span aria-hidden="true">📍</span>
          </div>
          <p className="section-desc">هر منطقه یک استعداد را می‌سنجد و به یک حوزه تحصیلی مرتبط است.</p>
          <div className="rooms-grid">
            {rooms.map(([icon, name, skill, tag]) => (
              <div className="room-card" key={name}>
                <span className="room-emoji">{icon}</span>
                <div className="room-name">{name}</div>
                <div className="room-skill">{skill}</div>
                <span className="room-tag">{tag}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        <section>
          <div className="section-tag">چگونه کار می‌کند</div>
          <h2 className="section-title">مسیر دریافت گزارش هدایت تحصیلی</h2>
          <div className="steps">
            {steps.map(([number, title, description]) => (
              <div className="step" key={number}>
                <div className="step-num">{number}</div>
                <div className="step-content">
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer>
          <div className="footer-logo">
            <a href="http://www.farzanegane4.ir/" target="_blank" rel="noreferrer">
              کلیه حقوق متعلق به دبیرستان فرزانگان ۴ می‌باشد
            </a>
          </div>
          <div>سامانه هوشمند هدایت تحصیلی · سمپاد · پایه نهم · ۱۴۰۴</div>
          <div>طراحی شده برای دانش‌آموزان نخبه ایران</div>
        </footer>
      </div>
    </>
  );
}

export default HomePage;
