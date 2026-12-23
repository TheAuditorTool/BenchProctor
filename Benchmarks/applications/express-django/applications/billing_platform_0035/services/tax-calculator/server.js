const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const computeTax = require("./tax_rate").computeTax;
const verifyCheckpoint = require("./verify_checkpoint").verifyCheckpoint;
const publishRoster = require("./publish_roster").publishRoster;
const rotateCheckpoint = require("./rotate_checkpoint").rotateCheckpoint;
const archiveManifest = require("./archive_manifest").archiveManifest;
const exportIndex = require("./export_index").exportIndex;
const verifyProfile = require("./verify_profile").verifyProfile;
const rotateBundle = require("./rotate_bundle").rotateBundle;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/computeTax", express.Router({ mergeParams: true }).post("/", route(computeTax)));
app.use("/verifyCheckpoint", express.Router({ mergeParams: true }).post("/", route(verifyCheckpoint)));
app.use("/publishRoster", express.Router({ mergeParams: true }).post("/", route(publishRoster)));
app.use("/rotateCheckpoint/:id", express.Router({ mergeParams: true }).post("/", route(rotateCheckpoint)));
app.use("/archiveManifest", express.Router({ mergeParams: true }).post("/", route(archiveManifest)));
app.use("/exportIndex", express.Router({ mergeParams: true }).post("/", route(exportIndex)));
app.use("/verifyProfile", express.Router({ mergeParams: true }).post("/", route(verifyProfile)));
app.use("/rotateBundle", express.Router({ mergeParams: true }).post("/", route(rotateBundle)));

app.listen(3000, "0.0.0.0");
