const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const renderThumbnail = require("./thumbnail_render").renderThumbnail;
const compactManifest = require("./compact_manifest").compactManifest;
const pruneConfig = require("./prune_config").pruneConfig;
const summarizeManifest = require("./summarize_manifest").summarizeManifest;
const buildCheckpoint = require("./build_checkpoint").buildCheckpoint;
const loadStream = require("./load_stream").loadStream;
const buildPolicy = require("./build_policy").buildPolicy;
const enrichCaption = require("./enrich_caption").enrichCaption;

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
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/renderThumbnail", route(renderThumbnail));
app.post("/compactManifest", route(compactManifest));
app.post("/pruneConfig", route(pruneConfig));
app.post("/summarizeManifest", route(summarizeManifest));
app.post("/buildCheckpoint", route(buildCheckpoint));
app.post("/loadStream", route(loadStream));
app.post("/buildPolicy", route(buildPolicy));
app.post("/enrichCaption", route(enrichCaption));

app.listen(3000, "0.0.0.0");
