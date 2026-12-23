const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const storeAttachment = require("./attachment_store").storeAttachment;
const archiveDigest = require("./archive_digest").archiveDigest;
const rotateTicket = require("./rotate_ticket").rotateTicket;
const publishManifest = require("./publish_manifest").publishManifest;
const renderSchedule = require("./render_schedule").renderSchedule;
const publishRecord = require("./publish_record").publishRecord;
const pruneSurvey = require("./prune_survey").pruneSurvey;
const auditPolicy = require("./audit_policy").auditPolicy;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/storeAttachment", storeAttachment);
app.post("/archiveDigest", archiveDigest);
app.post("/rotateTicket", rotateTicket);
app.post("/publishManifest", publishManifest);
app.post("/renderSchedule", renderSchedule);
app.post("/publishRecord", publishRecord);
app.post("/pruneSurvey", pruneSurvey);
app.post("/auditPolicy", auditPolicy);

app.listen(3000, "0.0.0.0");
