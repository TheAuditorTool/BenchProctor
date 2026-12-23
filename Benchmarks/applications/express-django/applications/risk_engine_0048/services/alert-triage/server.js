const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const triageAlert = require("./alert_triage").triageAlert;
const pruneCheckpoint = require("./prune_checkpoint").pruneCheckpoint;
const buildIndex = require("./build_index").buildIndex;
const collectWindow = require("./collect_window").collectWindow;
const validateConfig = require("./validate_config").validateConfig;
const collectRecord = require("./collect_record").collectRecord;
const rotateDigest = require("./rotate_digest").rotateDigest;
const resolveRecord = require("./resolve_record").resolveRecord;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/triageAlert").post(route(triageAlert));
app.route("/pruneCheckpoint").post(route(pruneCheckpoint));
app.route("/buildIndex").post(route(buildIndex));
app.route("/collectWindow").post(route(collectWindow));
app.route("/validateConfig").post(route(validateConfig));
app.route("/collectRecord").post(route(collectRecord));
app.route("/rotateDigest").post(route(rotateDigest));
app.route("/resolveRecord").post(route(resolveRecord));

app.listen(3000, "0.0.0.0");
