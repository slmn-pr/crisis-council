import { useCallback, useEffect, useState } from "react";
import "../styles/admin.css";

type Tab = "overview" | "users" | "results";

interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

interface Stats {
  totals: { users: number; results: number; results_24h: number };
  missions: Array<{ mission: string; count: number; players: number }>;
  scored: { avg: number | null; max: number | null };
  daily: Array<{ day: string; count: number }>;
}

interface AdminUser {
  id: string;
  firstName: string;
  lastName: string;
  nickname: string;
  avatar: string;
  resultsCount: number;
  lastActivity: string | null;
  createdAt: string;
}

interface AdminResult {
  id: string;
  mission: string;
  data: { finalScore?: number };
  createdAt: string;
  userId: string;
  nickname: string;
  avatar: string;
}

const missionNames: Record<string, string> = {
  scored: "امتیازی",
  analytical: "تحلیلی",
  team: "تیمی",
};

function formatNumber(value: unknown): string {
  return typeof value === "number" ? new Intl.NumberFormat("fa-IR").format(value) : String(value ?? "—");
}

function formatDate(value: string | null): string {
  return value ? new Date(value).toLocaleString("fa-IR") : "—";
}

async function api<T>(url: string): Promise<T> {
  const response = await fetch(url, { credentials: "same-origin" });
  if (response.status === 401 || response.status === 403) {
    window.location.assign("/pages/admin-login.html");
    throw new Error("نشست مدیر معتبر نیست.");
  }
  if (!response.ok) {
    const body: { error?: string } = await response.json().catch(() => ({}));
    throw new Error(body.error || `خطای سرور (${response.status})`);
  }
  return response.json();
}

function queryString(values: Record<string, string | number>) {
  return new URLSearchParams(
    Object.entries(values)
      .filter(([, value]) => value !== "")
      .map(([key, value]) => [key, String(value)]),
  ).toString();
}

function JsonDialog({ value, onClose }: { value: object | null; onClose: () => void }) {
  if (!value) return null;
  return (
    <div className="admin-dialog-backdrop" role="presentation" onClick={onClose}>
      <section className="admin-dialog" role="dialog" aria-modal="true" aria-label="جزئیات">
        <pre>{JSON.stringify(value, null, 2)}</pre>
        <button type="button" onClick={onClose}>بستن</button>
      </section>
    </div>
  );
}

function Overview() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api<Stats>("/api/admin/stats").then(setStats).catch((cause: Error) => setError(cause.message));
  }, []);

  if (error) return <p className="admin-error" role="alert">{error}</p>;
  if (!stats) return <p>در حال بارگذاری…</p>;

  const max = Math.max(1, ...stats.daily.map((day) => day.count));
  const cards = [
    ["کاربران", stats.totals.users],
    ["کل نتایج", stats.totals.results],
    ["نتایج ۲۴ ساعت اخیر", stats.totals.results_24h],
    ["میانگین امتیاز", stats.scored.avg],
    ["بالاترین امتیاز", stats.scored.max],
  ];

  return (
    <>
      <section className="admin-cards">
        {cards.map(([label, value]) => (
          <article className="admin-card" key={label}>
            <span>{label}</span><b>{formatNumber(value)}</b>
          </article>
        ))}
      </section>
      <h2>فعالیت ۳۰ روز اخیر</h2>
      <div className="admin-bars" aria-label="فعالیت ۳۰ روز اخیر">
        {stats.daily.map((day) => (
          <div className="admin-bar" key={day.day} title={`${day.day}: ${day.count}`} style={{ height: `${(day.count / max) * 100}%` }} />
        ))}
      </div>
      <h2>به تفکیک مأموریت</h2>
      <div className="admin-table-wrap">
        <table>
          <thead><tr><th>مأموریت</th><th>تعداد نتایج</th><th>بازیکنان یکتا</th></tr></thead>
          <tbody>{stats.missions.map((mission) => (
            <tr key={mission.mission}>
              <td>{missionNames[mission.mission] || mission.mission}</td>
              <td>{formatNumber(mission.count)}</td>
              <td>{formatNumber(mission.players)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </>
  );
}

function AdminApp() {
  const [tab, setTab] = useState<Tab>("overview");
  const [query, setQuery] = useState("");
  const [mission, setMission] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState<PageResult<AdminUser> | null>(null);
  const [results, setResults] = useState<PageResult<AdminResult> | null>(null);
  const [error, setError] = useState("");
  const [details, setDetails] = useState<object | null>(null);

  useEffect(() => {
    document.title = "پنل مدیریت | شورای بحران ۲۰۵۰";
  }, []);

  const loadList = useCallback(async () => {
    if (tab === "overview") return;
    setError("");
    const params: Record<string, string | number> = { page, limit: 20, q: query };
    if (tab === "results") Object.assign(params, { mission, from, to });
    try {
      if (tab === "users") {
        setUsers(await api<PageResult<AdminUser>>(`/api/admin/users?${queryString(params)}`));
      } else {
        setResults(await api<PageResult<AdminResult>>(`/api/admin/results?${queryString(params)}`));
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "بارگذاری ناموفق بود.");
    }
  }, [tab, page, query, mission, from, to]);

  useEffect(() => {
    if (tab === "overview") return;
    const timer = window.setTimeout(loadList, 250);
    return () => window.clearTimeout(timer);
  }, [loadList, tab]);

  function changeTab(next: Tab) {
    setTab(next);
    setPage(1);
    setQuery("");
    setMission("");
    setFrom("");
    setTo("");
    setUsers(null);
    setResults(null);
  }

  async function logout() {
    const response = await fetch("/api/logout", { method: "POST", credentials: "same-origin" });
    if (!response.ok) throw new Error("خروج ناموفق بود.");
    window.location.assign("/pages/admin-login.html");
  }

  const list = tab === "users" ? users : results;
  const pages = Math.max(1, Math.ceil((list?.total ?? 0) / (list?.limit ?? 20)));

  return (
    <div className="admin-page" dir="rtl">
      <header className="admin-top">
        <h1>پنل مدیریت</h1>
        <nav aria-label="بخش‌های پنل">
          {(["overview", "users", "results"] as const).map((item) => (
            <button type="button" key={item} className={tab === item ? "on" : ""} onClick={() => changeTab(item)}>
              {{ overview: "نمای کلی", users: "کاربران", results: "نتایج" }[item]}
            </button>
          ))}
        </nav>
        <button type="button" onClick={() => { void logout().catch((cause: Error) => setError(cause.message)); }}>خروج</button>
      </header>
      <main className="admin-content">
        {tab === "overview" ? <Overview /> : (
          <>
            <div className="admin-filters">
              <input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={tab === "users" ? "جستجوی نام یا نام مستعار…" : "جستجوی کاربر…"} />
              {tab === "results" && (
                <>
                  <select value={mission} onChange={(event) => { setMission(event.target.value); setPage(1); }}>
                    <option value="">همه مأموریت‌ها</option>
                    {Object.entries(missionNames).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
                  </select>
                  <input aria-label="از تاریخ" type="date" value={from} onChange={(event) => { setFrom(event.target.value); setPage(1); }} />
                  <input aria-label="تا تاریخ" type="date" value={to} onChange={(event) => { setTo(event.target.value); setPage(1); }} />
                  <button type="button" onClick={() => { window.location.assign(`/api/admin/export.csv?${queryString({ q: query, mission, from, to })}`); }}>خروجی CSV</button>
                </>
              )}
            </div>
            {error && <p className="admin-error" role="alert">{error}</p>}
            {tab === "users" && users && (
              <div className="admin-table-wrap">
                <table>
                  <thead><tr><th>نام مستعار</th><th>نام</th><th>تعداد نتایج</th><th>آخرین فعالیت</th><th>عضویت</th></tr></thead>
                  <tbody>{users.items.map((user) => (
                    <tr key={user.id} onClick={() => {
                      api<object>(`/api/admin/users/${user.id}`).then(setDetails).catch((cause: Error) => setError(cause.message));
                    }}>
                      <td>{user.avatar} {user.nickname}</td><td>{user.firstName} {user.lastName}</td>
                      <td>{formatNumber(user.resultsCount)}</td><td>{formatDate(user.lastActivity)}</td><td>{formatDate(user.createdAt)}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            )}
            {tab === "results" && results && (
              <div className="admin-table-wrap">
                <table>
                  <thead><tr><th>زمان</th><th>مأموریت</th><th>کاربر</th><th>امتیاز</th></tr></thead>
                  <tbody>{results.items.map((result) => (
                    <tr key={result.id} onClick={() => setDetails(result)}>
                      <td>{formatDate(result.createdAt)}</td><td>{missionNames[result.mission] || result.mission}</td>
                      <td>{result.avatar} {result.nickname}</td><td>{formatNumber(result.data?.finalScore)}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            )}
            {!error && !list && <p>در حال بارگذاری…</p>}
            {list && (
              <div className="admin-pager">
                <button type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>قبلی</button>
                <span>{formatNumber(page)} / {formatNumber(pages)} — {formatNumber(list.total)} مورد</span>
                <button type="button" disabled={page >= pages} onClick={() => setPage((value) => value + 1)}>بعدی</button>
              </div>
            )}
          </>
        )}
      </main>
      <JsonDialog value={details} onClose={() => setDetails(null)} />
    </div>
  );
}

export default AdminApp;
