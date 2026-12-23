const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const capturePayment = require("./payment_capture").capturePayment;
const renderCharge = require("./render_charge").renderCharge;
const reconcileCheckpoint = require("./reconcile_checkpoint").reconcileCheckpoint;
const verifyConfig = require("./verify_config").verifyConfig;
const validateProfile = require("./validate_profile").validateProfile;
const normalizeBundle = require("./normalize_bundle").normalizeBundle;
const enrichSummary = require("./enrich_summary").enrichSummary;
const verifyBundle = require("./verify_bundle").verifyBundle;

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

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/capturePayment/:id", express.Router({ mergeParams: true }).post("/", route(capturePayment)));
app.use("/renderCharge", express.Router({ mergeParams: true }).post("/", route(renderCharge)));
app.use("/reconcileCheckpoint/:id", express.Router({ mergeParams: true }).post("/", route(reconcileCheckpoint)));
app.use("/verifyConfig", express.Router({ mergeParams: true }).post("/", route(verifyConfig)));
app.use("/validateProfile", express.Router({ mergeParams: true }).post("/", route(validateProfile)));
app.use("/normalizeBundle", express.Router({ mergeParams: true }).post("/", route(normalizeBundle)));
app.use("/enrichSummary", express.Router({ mergeParams: true }).post("/", route(enrichSummary)));
app.use("/verifyBundle/:id", express.Router({ mergeParams: true }).post("/", route(verifyBundle)));

app.listen(3000, "0.0.0.0");
