const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const buildManifest = require("./manifest_build").buildManifest;
const collectSnapshot = require("./collect_snapshot").collectSnapshot;
const normalizeSnapshot = require("./normalize_snapshot").normalizeSnapshot;
const exportLabel = require("./export_label").exportLabel;
const normalizeWindow = require("./normalize_window").normalizeWindow;
const enrichCheckpoint = require("./enrich_checkpoint").enrichCheckpoint;
const renderConfig = require("./render_config").renderConfig;
const annotatePolicy = require("./annotate_policy").annotatePolicy;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/buildManifest").post(route(buildManifest));
app.route("/collectSnapshot").post(route(collectSnapshot));
app.route("/normalizeSnapshot").post(route(normalizeSnapshot));
app.route("/exportLabel").post(route(exportLabel));
app.route("/normalizeWindow").post(route(normalizeWindow));
app.route("/enrichCheckpoint").post(route(enrichCheckpoint));
app.route("/renderConfig").post(route(renderConfig));
app.route("/annotatePolicy").post(route(annotatePolicy));

app.listen(3000, "0.0.0.0");
