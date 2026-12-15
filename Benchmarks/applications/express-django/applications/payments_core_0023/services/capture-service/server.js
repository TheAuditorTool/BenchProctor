const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const settleCapture = require("./capture_settle").settleCapture;
const summarizeBundle = require("./summarize_bundle").summarizeBundle;
const rotateThreshold = require("./rotate_threshold").rotateThreshold;
const renderPolicy = require("./render_policy").renderPolicy;
const compactConfig = require("./compact_config").compactConfig;
const loadMandate = require("./load_mandate").loadMandate;
const loadDispute = require("./load_dispute").loadDispute;
const formatBatch = require("./format_batch").formatBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/settleCapture", handler: route(settleCapture) },
  { path: "/summarizeBundle", handler: route(summarizeBundle) },
  { path: "/rotateThreshold", handler: route(rotateThreshold) },
  { path: "/renderPolicy", handler: route(renderPolicy) },
  { path: "/compactConfig", handler: route(compactConfig) },
  { path: "/loadMandate", handler: route(loadMandate) },
  { path: "/loadDispute", handler: route(loadDispute) },
  { path: "/formatBatch", handler: route(formatBatch) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
