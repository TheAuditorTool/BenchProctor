const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const syncDirectory = require("./directory_sync").syncDirectory;
const renderToken = require("./render_token").renderToken;
const validateRoster = require("./validate_roster").validateRoster;
const publishDevice = require("./publish_device").publishDevice;
const publishRecord = require("./publish_record").publishRecord;
const collectSchedule = require("./collect_schedule").collectSchedule;
const annotateRoster = require("./annotate_roster").annotateRoster;
const auditRoster = require("./audit_roster").auditRoster;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/syncDirectory").post(route(syncDirectory));
app.route("/renderToken").post(route(renderToken));
app.route("/validateRoster").post(route(validateRoster));
app.route("/publishDevice").post(route(publishDevice));
app.route("/publishRecord/:id").post(route(publishRecord));
app.route("/collectSchedule").post(route(collectSchedule));
app.route("/annotateRoster").post(route(annotateRoster));
app.route("/auditRoster").post(route(auditRoster));

app.listen(3000, "0.0.0.0");
