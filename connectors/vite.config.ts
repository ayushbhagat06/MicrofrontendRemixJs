import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import federation from "@originjs/vite-plugin-federation";

function fixFederationPlaceholders(): Plugin {
  return {
    name: "fix-federation-placeholders",
    enforce: "post",
    renderChunk(code) {
      if (code.includes("__rf_placeholder__shareScope")) {
        return code.replace(
          /\{\s*__rf_placeholder__shareScope\s*\}/g,
          "{}"
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
    {
      ...federation({
        name: "connectors",
        filename: "remoteEntry.js",
        exposes: {
          "./ConnectorApp": "./app/components/ConnectorApp.tsx",
        },
        shared: ["react", "react-dom"],
      }),
      applyToEnvironment: (env: { name: string }) => env.name === "client",
    },
    fixFederationPlaceholders(),
  ],
  server: {
    port: 4174,
  },
  preview: {
    port: 4174,
  },
});
