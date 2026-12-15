const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const applyMacro = require("./macro_apply").applyMacro;
const summarizeCheckpoint = require("./summarize_checkpoint").summarizeCheckpoint;
const renderBatch = require("./render_batch").renderBatch;
const compactSnapshot = require("./compact_snapshot").compactSnapshot;
const formatLedger = require("./format_ledger").formatLedger;
const compactReport = require("./compact_report").compactReport;
const normalizeTicket = require("./normalize_ticket").normalizeTicket;
const normalizeRecord = require("./normalize_record").normalizeRecord;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/applyMacro", handler: route(applyMacro) },
  { path: "/summarizeCheckpoint", handler: route(summarizeCheckpoint) },
  { path: "/renderBatch", handler: route(renderBatch) },
  { path: "/compactSnapshot", handler: route(compactSnapshot) },
  { path: "/formatLedger", handler: route(formatLedger) },
  { path: "/compactReport", handler: route(compactReport) },
  { path: "/normalizeTicket", handler: route(normalizeTicket) },
  { path: "/normalizeRecord", handler: route(normalizeRecord) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
