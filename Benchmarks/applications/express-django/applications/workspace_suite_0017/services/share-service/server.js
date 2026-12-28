const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const grantShare = require("./share_grant").grantShare;
const enrichCheckpoint = require("./enrich_checkpoint").enrichCheckpoint;
const annotateMembership = require("./annotate_membership").annotateMembership;
const auditSummary = require("./audit_summary").auditSummary;
const enrichComment = require("./enrich_comment").enrichComment;
const collectRecord = require("./collect_record").collectRecord;
const exportSchedule = require("./export_schedule").exportSchedule;
const summarizeBatch = require("./summarize_batch").summarizeBatch;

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/grantShare", handler: grantShare },
  { path: "/enrichCheckpoint", handler: enrichCheckpoint },
  { path: "/annotateMembership", handler: annotateMembership },
  { path: "/auditSummary", handler: auditSummary },
  { path: "/enrichComment", handler: enrichComment },
  { path: "/collectRecord", handler: collectRecord },
  { path: "/exportSchedule", handler: exportSchedule },
  { path: "/summarizeBatch", handler: summarizeBatch },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
