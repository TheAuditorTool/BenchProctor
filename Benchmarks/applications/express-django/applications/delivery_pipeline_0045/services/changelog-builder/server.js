const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const buildChangelog = require("./changelog_build").buildChangelog;
const summarizeDigest = require("./summarize_digest").summarizeDigest;
const compactSchedule = require("./compact_schedule").compactSchedule;
const fetchDigest = require("./fetch_digest").fetchDigest;
const formatProfile = require("./format_profile").formatProfile;
const loadCheckpoint = require("./load_checkpoint").loadCheckpoint;
const compactManifest = require("./compact_manifest").compactManifest;
const normalizeIndex = require("./normalize_index").normalizeIndex;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/buildChangelog").post(route(buildChangelog));
app.route("/summarizeDigest").post(route(summarizeDigest));
app.route("/compactSchedule").post(route(compactSchedule));
app.route("/fetchDigest").post(route(fetchDigest));
app.route("/formatProfile").post(route(formatProfile));
app.route("/loadCheckpoint").post(route(loadCheckpoint));
app.route("/compactManifest").post(route(compactManifest));
app.route("/normalizeIndex").post(route(normalizeIndex));

app.listen(3000, "0.0.0.0");
