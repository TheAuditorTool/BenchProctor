const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const syncWatchlist = require("./watchlist_sync").syncWatchlist;
const fetchPolicy = require("./fetch_policy").fetchPolicy;
const loadSummary = require("./load_summary").loadSummary;
const enrichHeader = require("./enrich_header").enrichHeader;
const formatSummary = require("./format_summary").formatSummary;
const compactConfig = require("./compact_config").compactConfig;
const renderCase = require("./render_case").renderCase;
const archiveSchedule = require("./archive_schedule").archiveSchedule;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/syncWatchlist", express.Router({ mergeParams: true }).post("/", syncWatchlist));
app.use("/fetchPolicy", express.Router({ mergeParams: true }).post("/", fetchPolicy));
app.use("/loadSummary", express.Router({ mergeParams: true }).post("/", loadSummary));
app.use("/enrichHeader", express.Router({ mergeParams: true }).post("/", enrichHeader));
app.use("/formatSummary", express.Router({ mergeParams: true }).post("/", formatSummary));
app.use("/compactConfig", express.Router({ mergeParams: true }).post("/", compactConfig));
app.use("/renderCase", express.Router({ mergeParams: true }).post("/", renderCase));
app.use("/archiveSchedule", express.Router({ mergeParams: true }).post("/", archiveSchedule));

app.listen(3000, "0.0.0.0");
