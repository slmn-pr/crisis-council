import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import "../styles/admin.css";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "ورود مدیر | شورای بحران ۲۰۵۰";
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      const result: { error?: string } = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(result.error || "نام کاربری یا رمز عبور صحیح نیست.");
        return;
      }
      window.location.assign("/admin/");
    } catch {
      setError("ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید و دوباره تلاش کنید.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="admin-login" dir="rtl">
      <div className="admin-login-orb admin-login-orb-blue" aria-hidden="true" />
      <div className="admin-login-orb admin-login-orb-purple" aria-hidden="true" />
      <section className="admin-login-shell">
        <div className="admin-brand">
          <span className="admin-brand-symbol" aria-hidden="true">⌘</span>
          <span><strong>CRISIS COUNCIL</strong><small>MISSION CONTROL · 2050</small></span>
        </div>
        <div className="admin-login-card">
          <div className="admin-lock" aria-hidden="true">⌑</div>
          <p className="admin-eyebrow">RESTRICTED ACCESS</p>
          <h1>ورود مدیر</h1>
          <p className="admin-login-intro">برای ورود به پنل مدیریت، اطلاعات حساب خود را وارد کنید.</p>
          <form onSubmit={submit}>
            <label>
              نام کاربری
              <input name="username" placeholder="نام کاربری مدیر" autoComplete="username" required />
            </label>
            <label>
              رمز عبور
              <input name="password" type="password" placeholder="رمز عبور حساب" autoComplete="current-password" required />
            </label>
            <p className="admin-login-error" role="alert" aria-live="polite">{error}</p>
            <button type="submit" disabled={submitting}>
              {submitting ? "در حال بررسی اطلاعات…" : "ورود به پنل مدیریت"}
              <span aria-hidden="true">←</span>
            </button>
          </form>
          <p className="admin-security-note">◈ دسترسی محدود به مدیران سامانه</p>
        </div>
        <p className="admin-login-footer">SECURE ADMIN TERMINAL · 2050</p>
      </section>
    </main>
  );
}
