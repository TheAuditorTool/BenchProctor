const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const inviteMember = require("./member_invite").inviteMember;
const formatDocument = require("./format_document").formatDocument;
const pruneSnapshot = require("./prune_snapshot").pruneSnapshot;
const validateIndex = require("./validate_index").validateIndex;
const resolveReport = require("./resolve_report").resolveReport;
const reconcileDocument = require("./reconcile_document").reconcileDocument;
const pruneRoster = require("./prune_roster").pruneRoster;
const archiveRecord = require("./archive_record").archiveRecord;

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
app.post("/inviteMember", inviteMember);
app.post("/formatDocument/:id", formatDocument);
app.post("/pruneSnapshot", pruneSnapshot);
app.post("/validateIndex", validateIndex);
app.post("/resolveReport", resolveReport);
app.post("/reconcileDocument", reconcileDocument);
app.post("/pruneRoster/:id", pruneRoster);
app.post("/archiveRecord", archiveRecord);

app.listen(3000, "0.0.0.0");
