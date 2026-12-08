import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error: rawError, reset }: { error: unknown; reset: () => void }) {
  const error = rawError instanceof Error ? rawError : new Error(String(rawError));
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#efe7f7" },
      { title: "ExamPulse — Calm Exam Practice" },
      {
        name: "description",
        content:
          "ExamPulse is a calm, sensory-friendly exam practice app for decoding questions, building strategies and earning rewards.",
      },
      { property: "og:type", content: "website" },
      // Explicit, full-size OG/Twitter image: without this, link previews (iMessage,
      // Slack, etc.) fall back to favicon.ico (48×48) and blow it up to the card's
      // icon size, which is what was showing up blurry. og-image.png is the master
      // 512×512 app icon flattened onto a solid background (no transparency, since
      // not every preview renderer composites alpha correctly).
      { property: "og:image", content: "https://exam-clarity-gules.vercel.app/share-image.jpg" },
      { property: "og:image:width", content: "512" },
      { property: "og:image:height", content: "512" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://exam-clarity-gules.vercel.app/share-image.jpg" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700&family=Lexend:wght@400;500;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/** After a new deploy, a tab that was already open still points at the old hashed files, which
 * no longer exist ("Failed to fetch dynamically imported module"). Reload once to pick up the
 * new version. The sessionStorage flag stops a reload loop if the file is genuinely missing. */
function useReloadOnStaleChunk() {
  useEffect(() => {
    const onError = (event: Event) => {
      try {
        if (sessionStorage.getItem("stale-chunk-reload")) return;
        sessionStorage.setItem("stale-chunk-reload", "1");
      } catch {
        return;
      }
      event.preventDefault();
      window.location.reload();
    };
    window.addEventListener("vite:preloadError", onError);
    const clear = window.setTimeout(() => {
      try {
        sessionStorage.removeItem("stale-chunk-reload");
      } catch {
        // ignore
      }
    }, 10_000);
    return () => {
      window.removeEventListener("vite:preloadError", onError);
      window.clearTimeout(clear);
    };
  }, []);
}

/** Registers the offline/installability service worker (public/sw.js), production
 * builds only — during `vite dev` a cached response would be easy to mistake for a
 * bug, so this stays off there and only runs against a real deployed build. */
function useRegisterServiceWorker() {
  useEffect(() => {
    if (!import.meta.env.PROD) return;
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((error) => {
      console.error("Service worker registration failed", error);
    });
  }, []);
}

function RootComponent() {
  useReloadOnStaleChunk();
  useRegisterServiceWorker();
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}

