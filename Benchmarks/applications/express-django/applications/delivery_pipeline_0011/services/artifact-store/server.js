const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const publishArtifact = require("./artifact_publish").publishArtifact;
const reconcileSummary = require("./reconcile_summary").reconcileSummary;
const summarizeWindow = require("./summarize_window").summarizeWindow;
const exportRoster = require("./export_roster").exportRoster;
const verifyDigest = require("./verify_digest").verifyDigest;
const renderDigest = require("./render_digest").renderDigest;
const summarizeRelease = require("./summarize_release").summarizeRelease;
const summarizeApproval = require("./summarize_approval").summarizeApproval;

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
app.route("/publishArtifact").post(publishArtifact);
app.route("/reconcileSummary").post(reconcileSummary);
app.route("/summarizeWindow").post(summarizeWindow);
app.route("/exportRoster").post(exportRoster);
app.route("/verifyDigest").post(verifyDigest);
app.route("/renderDigest/:id").post(renderDigest);
app.route("/summarizeRelease").post(summarizeRelease);
app.route("/summarizeApproval").post(summarizeApproval);

app.listen(3000, "0.0.0.0");
