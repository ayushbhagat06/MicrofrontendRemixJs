import { useState } from "react";

const initialConnectors = [
  {
    id: "slack",
    name: "Slack",
    description: "Team messaging and collaboration",
    status: "connected" as const,
  },
  {
    id: "jira",
    name: "Jira",
    description: "Project tracking and issue management",
    status: "connected" as const,
  },
  {
    id: "github",
    name: "GitHub",
    description: "Code hosting and version control",
    status: "disconnected" as const,
  },
  {
    id: "salesforce",
    name: "Salesforce",
    description: "Customer relationship management",
    status: "disconnected" as const,
  },
];

const statusStyles = {
  connected: {
    badge: { backgroundColor: "#dcfce7", color: "#15803d" },
    dot: { backgroundColor: "#22c55e" },
    button: { backgroundColor: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca" },
    buttonLabel: "Disconnect",
  },
  disconnected: {
    badge: { backgroundColor: "#f3f4f6", color: "#6b7280" },
    dot: { backgroundColor: "#9ca3af" },
    button: { backgroundColor: "#2563eb", color: "#fff", border: "none" },
    buttonLabel: "Connect",
  },
};

export default function ConnectorApp() {
  const [connectors, setConnectors] = useState(initialConnectors);

  function toggle(id: string) {
    setConnectors((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: (c.status === "connected" ? "disconnected" : "connected") as "connected" | "disconnected" }
          : c
      )
    );
  }

  const connectedCount = connectors.filter((c) => c.status === "connected").length;

  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0, color: "#111827" }}>Connectors</h2>
          <p style={{ marginTop: 4, fontSize: 14, color: "#6b7280" }}>
            {connectedCount} of {connectors.length} connected &mdash; manage your third-party integrations
          </p>
        </div>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            borderRadius: 9999,
            backgroundColor: "#dbeafe",
            padding: "4px 12px",
            fontSize: 12,
            fontWeight: 500,
            color: "#1d4ed8",
          }}
        >
          Remote Microfrontend
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {connectors.map((connector) => {
          const styles = statusStyles[connector.status];
          return (
            <div
              key={connector.id}
              style={{
                borderRadius: 12,
                border: "1px solid #e5e7eb",
                backgroundColor: "#fff",
                padding: 20,
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h3 style={{ margin: 0, fontWeight: 600, fontSize: 16, color: "#111827" }}>{connector.name}</h3>
                  <p style={{ marginTop: 4, fontSize: 14, color: "#6b7280" }}>{connector.description}</p>
                </div>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    borderRadius: 9999,
                    padding: "2px 10px",
                    fontSize: 12,
                    fontWeight: 500,
                    ...styles.badge,
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", ...styles.dot }} />
                  {connector.status}
                </span>
              </div>
              <div style={{ marginTop: 16 }}>
                <button
                  onClick={() => toggle(connector.id)}
                  style={{
                    borderRadius: 8,
                    padding: "8px 16px",
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: "pointer",
                    ...styles.button,
                  }}
                >
                  {styles.buttonLabel}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
