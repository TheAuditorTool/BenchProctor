const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const applyTemplate = require("./template_apply").applyTemplate;
const archiveBatch = require("./archive_batch").archiveBatch;
const enrichLedger = require("./enrich_ledger").enrichLedger;
const renderComment = require("./render_comment").renderComment;
const mergeRecord = require("./merge_record").mergeRecord;
const resolveWorkspace = require("./resolve_workspace").resolveWorkspace;
const exportHeader = require("./export_header").exportHeader;
const loadReport = require("./load_report").loadReport;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/applyTemplate", handler: applyTemplate },
  { path: "/archiveBatch", handler: archiveBatch },
  { path: "/enrichLedger", handler: enrichLedger },
  { path: "/renderComment", handler: renderComment },
  { path: "/mergeRecord", handler: mergeRecord },
  { path: "/resolveWorkspace", handler: resolveWorkspace },
  { path: "/exportHeader", handler: exportHeader },
  { path: "/loadReport/:id", handler: loadReport },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
