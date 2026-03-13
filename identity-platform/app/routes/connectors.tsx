import { useEffect, useState, type ComponentType } from "react";
import * as React from "react";
import * as ReactDOM from "react-dom";

declare const globalThis: {
  __federation_shared__?: Record<string, Record<string, Record<string, { get: () => () => Promise<unknown>; loaded: number; scope: string }>>>;
} & typeof global;

function ensureSharedScope() {
  if (globalThis.__federation_shared__) return;
  globalThis.__federation_shared__ = {
    default: {
      react: {
        "0": {
          get: () => () => Promise.resolve(React),
          loaded: 1,
          scope: "default",
        },
      },
      "react-dom": {
        "0": {
          get: () => () => Promise.resolve(ReactDOM),
          loaded: 1,
          scope: "default",
        },
      },
    },
  };
}

export function meta() {
  return [
    { title: "Connectors - Identity Platform" },
    { name: "description", content: "Manage your connectors" },
  ];
}

export default function ConnectorsPage() {
  const [RemoteComponent, setRemoteComponent] = useState<ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    ensureSharedScope();
    import("connectors/ConnectorApp")
      .then((mod) => setRemoteComponent(() => mod.default))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <nav className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="/" className="text-lg font-bold text-gray-900 dark:text-white">
            Identity Platform
          </a>
          <div className="flex gap-4 text-sm">
            <a href="/" className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
              Home
            </a>
            <a href="/connectors" className="font-medium text-blue-600 dark:text-blue-400">
              Connectors
            </a>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-800 dark:bg-red-900/20">
            <h2 className="text-lg font-semibold text-red-700 dark:text-red-400">
              Failed to load remote module
            </h2>
            <p className="mt-2 text-sm text-red-600 dark:text-red-300">{error}</p>
            <p className="mt-4 text-xs text-red-500">
              Make sure the connectors app is built and running on port 4174
            </p>
          </div>
        ) : RemoteComponent ? (
          <RemoteComponent />
        ) : (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          </div>
        )}
      </main>
    </div>
  );
}
