const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const enqueueTranscode = require("./transcode_job").enqueueTranscode;
const resolveCaption = require("./resolve_caption").resolveCaption;
const compactRoster = require("./compact_roster").compactRoster;
const exportHeader = require("./export_header").exportHeader;
const enrichCaption = require("./enrich_caption").enrichCaption;
const rotateSnapshot = require("./rotate_snapshot").rotateSnapshot;
const exportRendition = require("./export_rendition").exportRendition;
const normalizeAsset = require("./normalize_asset").normalizeAsset;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/enqueueTranscode").post(enqueueTranscode);
app.route("/resolveCaption").post(resolveCaption);
app.route("/compactRoster").post(compactRoster);
app.route("/exportHeader").post(exportHeader);
app.route("/enrichCaption/:id").post(enrichCaption);
app.route("/rotateSnapshot/:id").post(rotateSnapshot);
app.route("/exportRendition").post(exportRendition);
app.route("/normalizeAsset").post(normalizeAsset);

app.listen(3000, "0.0.0.0");
