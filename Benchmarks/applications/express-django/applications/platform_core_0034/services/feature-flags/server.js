const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const evaluateFlag = require("./flag_evaluate").evaluateFlag;
const compactFlag = require("./compact_flag").compactFlag;
const annotateBatch = require("./annotate_batch").annotateBatch;
const verifyPolicy = require("./verify_policy").verifyPolicy;
const verifyProfile = require("./verify_profile").verifyProfile;
const mergeDigest = require("./merge_digest").mergeDigest;
const rotateBundle = require("./rotate_bundle").rotateBundle;
const compactTenant = require("./compact_tenant").compactTenant;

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

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/evaluateFlag/:id", route(evaluateFlag));
app.post("/compactFlag", route(compactFlag));
app.post("/annotateBatch", route(annotateBatch));
app.post("/verifyPolicy", route(verifyPolicy));
app.post("/verifyProfile", route(verifyProfile));
app.post("/mergeDigest", route(mergeDigest));
app.post("/rotateBundle", route(rotateBundle));
app.post("/compactTenant", route(compactTenant));

app.listen(3000, "0.0.0.0");
