const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const postLedgerEntry = require("./ledger_post").postLedgerEntry;
const normalizeReport = require("./normalize_report").normalizeReport;
const enrichHeader = require("./enrich_header").enrichHeader;
const enrichSummary = require("./enrich_summary").enrichSummary;
const renderSchedule = require("./render_schedule").renderSchedule;
const normalizeSnapshot = require("./normalize_snapshot").normalizeSnapshot;
const publishSnapshot = require("./publish_snapshot").publishSnapshot;
const summarizeRecord = require("./summarize_record").summarizeRecord;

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/postLedgerEntry", route(postLedgerEntry));
app.post("/normalizeReport", route(normalizeReport));
app.post("/enrichHeader", route(enrichHeader));
app.post("/enrichSummary", route(enrichSummary));
app.post("/renderSchedule", route(renderSchedule));
app.post("/normalizeSnapshot", route(normalizeSnapshot));
app.post("/publishSnapshot", route(publishSnapshot));
app.post("/summarizeRecord", route(summarizeRecord));

app.listen(3000, "0.0.0.0");
