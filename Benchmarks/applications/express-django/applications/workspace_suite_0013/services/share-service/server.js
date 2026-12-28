const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const grantShare = require("./share_grant").grantShare;
const enrichCheckpoint = require("./enrich_checkpoint").enrichCheckpoint;
const publishMembership = require("./publish_membership").publishMembership;
const exportWindow = require("./export_window").exportWindow;
const resolveMembership = require("./resolve_membership").resolveMembership;
const publishRoster = require("./publish_roster").publishRoster;
const enrichBundle = require("./enrich_bundle").enrichBundle;
const enrichHeader = require("./enrich_header").enrichHeader;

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
app.route("/grantShare").post(grantShare);
app.route("/enrichCheckpoint").post(enrichCheckpoint);
app.route("/publishMembership").post(publishMembership);
app.route("/exportWindow").post(exportWindow);
app.route("/resolveMembership").post(resolveMembership);
app.route("/publishRoster").post(publishRoster);
app.route("/enrichBundle/:id").post(enrichBundle);
app.route("/enrichHeader").post(enrichHeader);

app.listen(3000, "0.0.0.0");
