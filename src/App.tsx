import { lazy, Suspense } from "react";
import type { ComponentType, LazyExoticComponent } from "react";
import "./styles/global.css";

const pages: Record<string, LazyExoticComponent<ComponentType>> = {
  "/": lazy(() => import("./pages/HomePage")),
  "/index.html": lazy(() => import("./pages/HomePage")),
  "/pages/login.html": lazy(() => import("./pages/LoginPage")),
  "/pages/scored.html": lazy(() => import("./pages/ScoredMissionPage")),
  "/pages/analytical.html": lazy(() => import("./pages/AnalyticalMissionPage")),
  "/pages/team.html": lazy(() => import("./pages/TeamMissionPage")),
  "/pages/admin-login.html": lazy(() => import("./pages/AdminLoginPage")),
  "/admin": lazy(() => import("./pages/AdminDashboardPage")),
  "/admin/index.html": lazy(() => import("./pages/AdminDashboardPage")),
};

function PageNotFound() {
  return (
    <main className="not-found" dir="rtl">
      <h1>صفحه پیدا نشد</h1>
      <a href="/">بازگشت به خانه</a>
    </main>
  );
}

function PageLoading() {
  return <main className="page-loading" aria-live="polite">در حال بارگذاری…</main>;
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const Page = pages[pathname];

  if (!Page) return <PageNotFound />;
  return (
    <Suspense fallback={<PageLoading />}>
      <Page />
    </Suspense>
  );
}
