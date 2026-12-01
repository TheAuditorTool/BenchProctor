const express = require("express");
const session = require("express-session");
const multer = require("multer");

const rolloutConfig = require("./config_rollout").rolloutConfig;
const resolveSummary = require("./resolve_summary").resolveSummary;
const fetchSecret = require("./fetch_secret").fetchSecret;
const fetchSnapshot = require("./fetch_snapshot").fetchSnapshot;
const formatWindow = require("./format_window").formatWindow;
const summarizeIndex = require("./summarize_index").summarizeIndex;
const normalizeCheckpoint = require("./normalize_checkpoint").normalizeCheckpoint;
const reconcileSnapshot = require("./reconcile_snapshot").reconcileSnapshot;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/rolloutConfig", route(rolloutConfig));
app.post("/resolveSummary/:id", route(resolveSummary));
app.post("/fetchSecret", route(fetchSecret));
app.post("/fetchSnapshot", route(fetchSnapshot));
app.post("/formatWindow", route(formatWindow));
app.post("/summarizeIndex", route(summarizeIndex));
app.post("/normalizeCheckpoint", route(normalizeCheckpoint));
app.post("/reconcileSnapshot", route(reconcileSnapshot));

app.listen(3000, "0.0.0.0");
