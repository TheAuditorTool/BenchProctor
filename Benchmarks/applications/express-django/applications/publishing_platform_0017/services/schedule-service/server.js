const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const schedulePublication = require("./publish_schedule").schedulePublication;
const renderIndex = require("./render_index").renderIndex;
const renderConfig = require("./render_config").renderConfig;
const rotateManifest = require("./rotate_manifest").rotateManifest;
const fetchRevision = require("./fetch_revision").fetchRevision;
const compactThreshold = require("./compact_threshold").compactThreshold;
const publishThreshold = require("./publish_threshold").publishThreshold;
const pruneRecord = require("./prune_record").pruneRecord;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/schedulePublication/:id").post(schedulePublication);
app.route("/renderIndex/:id").post(renderIndex);
app.route("/renderConfig").post(renderConfig);
app.route("/rotateManifest").post(rotateManifest);
app.route("/fetchRevision").post(fetchRevision);
app.route("/compactThreshold").post(compactThreshold);
app.route("/publishThreshold").post(publishThreshold);
app.route("/pruneRecord").post(pruneRecord);

app.listen(3000, "0.0.0.0");
