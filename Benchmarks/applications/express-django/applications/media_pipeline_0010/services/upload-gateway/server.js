const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const uploadAsset = require("./asset_upload").uploadAsset;
const compactAsset = require("./compact_asset").compactAsset;
const annotateAsset = require("./annotate_asset").annotateAsset;
const verifyLedger = require("./verify_ledger").verifyLedger;
const annotatePolicy = require("./annotate_policy").annotatePolicy;
const archiveProfile = require("./archive_profile").archiveProfile;
const validateAsset = require("./validate_asset").validateAsset;
const mergeCaption = require("./merge_caption").mergeCaption;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/uploadAsset", uploadAsset);
app.post("/compactAsset", compactAsset);
app.post("/annotateAsset", annotateAsset);
app.post("/verifyLedger", verifyLedger);
app.post("/annotatePolicy", annotatePolicy);
app.post("/archiveProfile", archiveProfile);
app.post("/validateAsset", validateAsset);
app.post("/mergeCaption", mergeCaption);

app.listen(3000, "0.0.0.0");
