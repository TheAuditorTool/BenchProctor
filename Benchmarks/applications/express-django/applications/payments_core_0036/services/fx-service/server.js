const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const convertFx = require("./fx_convert").convertFx;
const formatConfig = require("./format_config").formatConfig;
const reconcilePayout = require("./reconcile_payout").reconcilePayout;
const formatPolicy = require("./format_policy").formatPolicy;
const enrichThreshold = require("./enrich_threshold").enrichThreshold;
const reconcileManifest = require("./reconcile_manifest").reconcileManifest;
const reconcileWindow = require("./reconcile_window").reconcileWindow;
const summarizeThreshold = require("./summarize_threshold").summarizeThreshold;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/convertFx", route(convertFx));
app.post("/formatConfig", route(formatConfig));
app.post("/reconcilePayout", route(reconcilePayout));
app.post("/formatPolicy", route(formatPolicy));
app.post("/enrichThreshold", route(enrichThreshold));
app.post("/reconcileManifest", route(reconcileManifest));
app.post("/reconcileWindow", route(reconcileWindow));
app.post("/summarizeThreshold", route(summarizeThreshold));

app.listen(3000, "0.0.0.0");
