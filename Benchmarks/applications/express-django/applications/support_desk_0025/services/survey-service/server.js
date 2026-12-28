const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const sendSurvey = require("./survey_send").sendSurvey;
const pruneMacro = require("./prune_macro").pruneMacro;
const reconcileProfile = require("./reconcile_profile").reconcileProfile;
const pruneRecord = require("./prune_record").pruneRecord;
const auditMacro = require("./audit_macro").auditMacro;
const verifyTicket = require("./verify_ticket").verifyTicket;
const reconcileRecord = require("./reconcile_record").reconcileRecord;
const buildMacro = require("./build_macro").buildMacro;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/sendSurvey", express.Router({ mergeParams: true }).post("/", sendSurvey));
app.use("/pruneMacro", express.Router({ mergeParams: true }).post("/", pruneMacro));
app.use("/reconcileProfile", express.Router({ mergeParams: true }).post("/", reconcileProfile));
app.use("/pruneRecord/:id", express.Router({ mergeParams: true }).post("/", pruneRecord));
app.use("/auditMacro", express.Router({ mergeParams: true }).post("/", auditMacro));
app.use("/verifyTicket", express.Router({ mergeParams: true }).post("/", verifyTicket));
app.use("/reconcileRecord", express.Router({ mergeParams: true }).post("/", reconcileRecord));
app.use("/buildMacro", express.Router({ mergeParams: true }).post("/", buildMacro));

app.listen(3000, "0.0.0.0");
