const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const indexMetadata = require("./metadata_index").indexMetadata;
const collectStream = require("./collect_stream").collectStream;
const formatStream = require("./format_stream").formatStream;
const formatSchedule = require("./format_schedule").formatSchedule;
const summarizeAsset = require("./summarize_asset").summarizeAsset;
const summarizeIndex = require("./summarize_index").summarizeIndex;
const reconcileRoster = require("./reconcile_roster").reconcileRoster;
const archiveCaption = require("./archive_caption").archiveCaption;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/indexMetadata", indexMetadata);
app.post("/collectStream", collectStream);
app.post("/formatStream", formatStream);
app.post("/formatSchedule", formatSchedule);
app.post("/summarizeAsset/:id", summarizeAsset);
app.post("/summarizeIndex", summarizeIndex);
app.post("/reconcileRoster", reconcileRoster);
app.post("/archiveCaption", archiveCaption);

app.listen(3000, "0.0.0.0");
