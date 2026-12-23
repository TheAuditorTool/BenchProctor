const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const evaluateFlag = require("./flag_evaluate").evaluateFlag;
const rotateWindow = require("./rotate_window").rotateWindow;
const loadSnapshot = require("./load_snapshot").loadSnapshot;
const rotateDigest = require("./rotate_digest").rotateDigest;
const publishPolicy = require("./publish_policy").publishPolicy;
const collectBundle = require("./collect_bundle").collectBundle;
const validateFlag = require("./validate_flag").validateFlag;
const verifySchedule = require("./verify_schedule").verifySchedule;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/evaluateFlag", evaluateFlag);
app.post("/rotateWindow", rotateWindow);
app.post("/loadSnapshot", loadSnapshot);
app.post("/rotateDigest", rotateDigest);
app.post("/publishPolicy", publishPolicy);
app.post("/collectBundle/:id", collectBundle);
app.post("/validateFlag", validateFlag);
app.post("/verifySchedule", verifySchedule);

app.listen(3000, "0.0.0.0");
