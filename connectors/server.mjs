import express from "express";
import { createRequestHandler } from "@react-router/express";

const app = express();

app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.use(express.static("build/client", { maxAge: "1h" }));

app.all(
  "*",
  createRequestHandler({
    build: await import("./build/server/index.js"),
  })
);

const port = process.env.PORT || 4174;
app.listen(port, () => {
  console.log(`Connectors remote: http://localhost:${port}`);
});
