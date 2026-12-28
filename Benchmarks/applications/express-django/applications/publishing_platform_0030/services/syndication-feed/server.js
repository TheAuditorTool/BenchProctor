const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const pushSyndication = require("./syndication_push").pushSyndication;
const pruneSummary = require("./prune_summary").pruneSummary;
const compactBatch = require("./compact_batch").compactBatch;
const verifyRoster = require("./verify_roster").verifyRoster;
const formatProfile = require("./format_profile").formatProfile;
const pruneArticle = require("./prune_article").pruneArticle;
const archiveReport = require("./archive_report").archiveReport;
const reconcilePolicy = require("./reconcile_policy").reconcilePolicy;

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
app.route("/pushSyndication").post(route(pushSyndication));
app.route("/pruneSummary").post(route(pruneSummary));
app.route("/compactBatch").post(route(compactBatch));
app.route("/verifyRoster").post(route(verifyRoster));
app.route("/formatProfile").post(route(formatProfile));
app.route("/pruneArticle").post(route(pruneArticle));
app.route("/archiveReport").post(route(archiveReport));
app.route("/reconcilePolicy").post(route(reconcilePolicy));

app.listen(3000, "0.0.0.0");
