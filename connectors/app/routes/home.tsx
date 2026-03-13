import type { Route } from "./+types/home";
import ConnectorApp from "../components/ConnectorApp";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Connectors - Remote App" },
    { name: "description", content: "Connectors Microfrontend Remote" },
  ];
}

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <nav
        style={{
          borderBottom: "1px solid #e5e7eb",
          backgroundColor: "#fff",
        }}
      >
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>
            Connectors
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              borderRadius: 9999,
              backgroundColor: "#f3e8ff",
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 500,
              color: "#7c3aed",
            }}
          >
            Remote App (standalone)
          </span>
        </div>
      </nav>

      <main style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px" }}>
        <ConnectorApp />
      </main>
    </div>
  );
}
