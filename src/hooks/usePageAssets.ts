import { useEffect, useState } from "react";

interface PageAssets {
  title: string;
  stylesheets?: readonly string[];
  scripts?: readonly string[];
  requiresLogin?: boolean;
}

const EMPTY_ASSETS: readonly string[] = [];

export default function usePageAssets({
  title,
  stylesheets = EMPTY_ASSETS,
  scripts = EMPTY_ASSETS,
  requiresLogin = false,
}: PageAssets): string {
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const previousTitle = document.title;
    document.title = title;
    if (requiresLogin) {
      document.documentElement.setAttribute("data-require-login", "");
    }

    const links = stylesheets.map((href) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.append(link);
      return link;
    });

    const loadedScripts: HTMLScriptElement[] = [];
    async function loadScripts() {
      for (const src of scripts) {
        if (cancelled) return;
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = src;
          script.async = false;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error(`Could not load page script: ${src}`));
          loadedScripts.push(script);
          document.body.append(script);
        });
      }
    }

    loadScripts().catch((cause: unknown) => {
      if (!cancelled) {
        const message = cause instanceof Error ? cause.message : "Page script failed to load";
        setError(message);
      }
    });

    return () => {
      cancelled = true;
      links.forEach((link) => link.remove());
      loadedScripts.forEach((script) => script.remove());
      document.title = previousTitle;
      if (requiresLogin) {
        document.documentElement.removeAttribute("data-require-login");
      }
    };
  }, [title, stylesheets, scripts, requiresLogin]);

  return error;
}
