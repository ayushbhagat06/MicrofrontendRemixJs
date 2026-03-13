import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Identity Platform - Host" },
    { name: "description", content: "Identity Platform Microfrontend Host" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <nav className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            Identity Platform
          </span>
          <div className="flex gap-4 text-sm">
            <a href="/" className="font-medium text-blue-600 dark:text-blue-400">
              Home
            </a>
            <a href="/connectors" className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
              Connectors
            </a>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Identity Platform
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Microfrontend Host Application
          </p>

          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800/50">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              How it works
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              This host app loads the <strong>Connectors</strong> microfrontend
              at runtime using Vite Module Federation. The remote component is
              served from a separate build and integrated seamlessly.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-800 dark:bg-blue-900/20">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300">
                  Host App
                </h3>
                <p className="mt-1 text-sm text-blue-700 dark:text-blue-400">
                  identity-platform (this app)
                </p>
                <p className="mt-2 text-xs text-blue-600 dark:text-blue-500">
                  Port 5173
                </p>
              </div>
              <div className="rounded-xl border border-purple-200 bg-purple-50 p-5 dark:border-purple-800 dark:bg-purple-900/20">
                <h3 className="font-semibold text-purple-900 dark:text-purple-300">
                  Remote App
                </h3>
                <p className="mt-1 text-sm text-purple-700 dark:text-purple-400">
                  connectors (loaded remotely)
                </p>
                <p className="mt-2 text-xs text-purple-600 dark:text-purple-500">
                  Port 4174
                </p>
              </div>
            </div>

            <a
              href="/connectors"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              View Connectors (Remote)
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
