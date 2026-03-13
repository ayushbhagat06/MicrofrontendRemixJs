import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("connectors", "routes/connectors.tsx"),
] satisfies RouteConfig;
