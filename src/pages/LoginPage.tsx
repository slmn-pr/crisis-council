import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import usePageAssets from "../hooks/usePageAssets";
import "../styles/login-components.css";

const LOGIN_STYLES = ["/css/login.css"] as const;
const avatars = ["🧑‍💻", "👩‍🔬", "👨‍💼", "👩‍🎓", "🧑‍🚀", "🕵️", "👨‍🔧", "👩‍✈️", "🧑‍🎤", "👨‍🏫", "👩‍⚕️", "🧑‍🎨"];

interface Profile {
  firstName: string;
  lastName: string;
  nickname: string;
  avatar: string;
}

interface FieldErrors {
  firstName?: string;
  lastName?: string;
  nickname?: string;
  avatar?: string;
}

export default function LoginPage() {
  const [profile, setProfile] = useState<Profile>({
    firstName: "",
    lastName: "",
    nickname: "",
    avatar: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const assetError = usePageAssets({
    title: "ورود به عملیات | شورای بحران ۲۰۵۰",
    stylesheets: LOGIN_STYLES,
  });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/me", { credentials: "same-origin", signal: controller.signal })
      .then(async (response) => {
        if (response.status === 401) return null;
        if (!response.ok) throw new Error(`خطای سرور (${response.status})`);
        return response.json() as Promise<{ user: Profile }>;
      })
      .then((result) => {
        if (result && !controller.signal.aborted) {
          setProfile({
            firstName: result.user.firstName,
            lastName: result.user.lastName,
            nickname: result.user.nickname,
            avatar: result.user.avatar,
          });
        }
      })
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) {
          setLoadError(cause instanceof Error ? cause.message : "بارگذاری پروفایل ناموفق بود.");
        }
      });
    return () => controller.abort();
  }, []);

  function updateField(field: keyof Profile, value: string) {
    setProfile((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!profile.firstName.trim()) nextErrors.firstName = "لطفاً نام خود را وارد کنید";
    if (!profile.lastName.trim()) nextErrors.lastName = "لطفاً نام خانوادگی خود را وارد کنید";
    if (!profile.nickname.trim()) nextErrors.nickname = "لطفاً یک نام مستعار انتخاب کنید";
    if (!profile.avatar) nextErrors.avatar = "لطفاً یک آواتار انتخاب کنید";
    setErrors(nextErrors);
    setSubmitError("");
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: profile.firstName.trim(),
          lastName: profile.lastName.trim(),
          nickname: profile.nickname.trim(),
          avatar: profile.avatar,
        }),
      });
      const result: { error?: string } = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSubmitError(result.error || `ورود ناموفق بود (${response.status}).`);
        return;
      }

      const allowedNext = ["scored.html", "analytical.html"];
      const next = new URLSearchParams(window.location.search).get("next");
      window.location.assign(`/pages/${allowedNext.includes(next ?? "") ? next : "scored.html"}`);
    } catch (cause) {
      setSubmitError(cause instanceof Error ? `ورود ناموفق بود: ${cause.message}` : "ارتباط با سرور برقرار نشد.");
    } finally {
      setSubmitting(false);
    }
  }

  const fullName = `${profile.firstName.trim()} ${profile.lastName.trim()}`.trim();

  return (
    <>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="topbar">
        <a href="/" className="back-btn">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M14.5 5 7.5 12l7 7M8 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>بازگشت به خانه</span>
        </a>
        <div className="mission-badge"><span className="status-dot" /> ورود به عملیات</div>
      </header>

      <main className="login-wrap">
        <div className="login-intro">
          <div className="login-icon" aria-hidden="true">🪪</div>
          <div className="login-eyebrow"><span className="eyebrow-line" /> پیش از شروع مأموریت <span className="eyebrow-line" /></div>
          <h1 className="login-title">هویت مأموریتی خود را بسازید</h1>
          <p className="login-desc">
            نام، نام مستعار و آواتار شما در طول عملیات به سایر اعضای تیم نمایش داده می‌شود.
          </p>
        </div>

        <form className="login-card" aria-label="اطلاعات مأمور" onSubmit={submit} noValidate>
          <div className="card-heading">
            <div><span className="card-kicker">AGENT PROFILE</span><h2>مشخصات مأمور</h2></div>
            <span className="required-note"><span className="req">*</span> فیلدهای الزامی</span>
          </div>

          <div className="field-row">
            <div className="field-group">
              <label className="field-label" htmlFor="first-name">نام <span className="req">*</span></label>
              <input
                id="first-name"
                className={`text-input${errors.firstName ? " error" : ""}`}
                value={profile.firstName}
                onChange={(event) => updateField("firstName", event.target.value)}
                placeholder="مثلاً سارا"
                autoComplete="given-name"
                maxLength={40}
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={errors.firstName ? "first-name-error" : undefined}
              />
              {errors.firstName && <div className="field-error show" id="first-name-error" role="alert">{errors.firstName}</div>}
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="last-name">نام خانوادگی <span className="req">*</span></label>
              <input
                id="last-name"
                className={`text-input${errors.lastName ? " error" : ""}`}
                value={profile.lastName}
                onChange={(event) => updateField("lastName", event.target.value)}
                placeholder="مثلاً رضایی"
                autoComplete="family-name"
                maxLength={40}
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={errors.lastName ? "last-name-error" : undefined}
              />
              {errors.lastName && <div className="field-error show" id="last-name-error" role="alert">{errors.lastName}</div>}
            </div>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="nickname">نام مستعار <span className="req">*</span></label>
            <input
              id="nickname"
              className={`text-input${errors.nickname ? " error" : ""}`}
              value={profile.nickname}
              onChange={(event) => updateField("nickname", event.target.value)}
              placeholder="نامی که اعضای تیم می‌بینند"
              autoComplete="nickname"
              maxLength={30}
              aria-invalid={Boolean(errors.nickname)}
              aria-describedby={errors.nickname ? "nickname-error" : undefined}
            />
            <span className="field-hint">یک نام کوتاه و به‌یادماندنی برای حضور در عملیات انتخاب کنید.</span>
            {errors.nickname && <div className="field-error show" id="nickname-error" role="alert">{errors.nickname}</div>}
          </div>

          <fieldset className="field-group avatar-field-group">
            <legend className="field-label">انتخاب آواتار <span className="req">*</span></legend>
            <div className="avatar-label-row"><span className="field-hint">نماینده‌ی شما در تیم</span></div>
            <div className="avatar-grid" role="group" aria-label="انتخاب آواتار">
              {avatars.map((avatar) => (
                <button
                  type="button"
                  className={`avatar-option${profile.avatar === avatar ? " selected" : ""}`}
                  key={avatar}
                  aria-label={avatar}
                  aria-pressed={profile.avatar === avatar}
                  onClick={() => updateField("avatar", avatar)}
                >
                  {avatar}
                </button>
              ))}
            </div>
            {errors.avatar && <div className="field-error show" role="alert">{errors.avatar}</div>}
          </fieldset>

          <div className="preview-card" aria-live="polite">
            <div className="preview-avatar">{profile.avatar || "🙂"}</div>
            <div className="preview-info">
              <div className="preview-label"><span className="preview-live-dot" /> پیش‌نمایش پروفایل شما</div>
              <div className="preview-name">{fullName || "نام و نام خانوادگی"}</div>
              <div className="preview-nick">{profile.nickname.trim() ? `@${profile.nickname.trim()}` : "نام مستعار"}</div>
            </div>
            <div className="preview-stamp" aria-hidden="true">AGENT<br />2050</div>
          </div>

          {loadError && <p className="field-error show" role="alert">{loadError}</p>}
          {(submitError || assetError) && <p className="field-error show" role="alert">{submitError || assetError}</p>}
          <button className="start-btn" type="submit" disabled={submitting}>
            <span>{submitting ? "در حال ورود…" : "ورود به عملیات"}</span>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="privacy-note"><span aria-hidden="true">◈</span> اطلاعات پروفایل برای شناسایی شما در جریان عملیات استفاده می‌شود.</p>
        </form>

        <div className="login-footer">
          <span className="footer-mark">CRISIS COUNCIL</span>
          <span>PROTOCOL 2050 <i /> SECURE ACCESS</span>
        </div>
      </main>
    </>
  );
}
