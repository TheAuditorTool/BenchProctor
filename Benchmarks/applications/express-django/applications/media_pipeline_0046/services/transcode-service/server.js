const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const enqueueTranscode = require("./transcode_job").enqueueTranscode;
const resolveReceipt = require("./resolve_receipt").resolveReceipt;
const publishBatch = require("./publish_batch").publishBatch;
const validateCaption = require("./validate_caption").validateCaption;
const annotateManifest = require("./annotate_manifest").annotateManifest;
const validateAsset = require("./validate_asset").validateAsset;
const compactConfig = require("./compact_config").compactConfig;
const collectManifest = require("./collect_manifest").collectManifest;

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
app.post("/enqueueTranscode", enqueueTranscode);
app.post("/resolveReceipt", resolveReceipt);
app.post("/publishBatch", publishBatch);
app.post("/validateCaption/:id", validateCaption);
app.post("/annotateManifest", annotateManifest);
app.post("/validateAsset", validateAsset);
app.post("/compactConfig", compactConfig);
app.post("/collectManifest", collectManifest);

app.listen(3000, "0.0.0.0");
