const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const raiseEscalation = require("./escalation_raise").raiseEscalation;
const resolveCheckpoint = require("./resolve_checkpoint").resolveCheckpoint;
const resolveBundle = require("./resolve_bundle").resolveBundle;
const validateMacro = require("./validate_macro").validateMacro;
const annotateConfig = require("./annotate_config").annotateConfig;
const normalizeManifest = require("./normalize_manifest").normalizeManifest;
const resolveDigest = require("./resolve_digest").resolveDigest;
const validateHeader = require("./validate_header").validateHeader;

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
app.post("/raiseEscalation", route(raiseEscalation));
app.post("/resolveCheckpoint/:id", route(resolveCheckpoint));
app.post("/resolveBundle", route(resolveBundle));
app.post("/validateMacro", route(validateMacro));
app.post("/annotateConfig", route(annotateConfig));
app.post("/normalizeManifest", route(normalizeManifest));
app.post("/resolveDigest", route(resolveDigest));
app.post("/validateHeader", route(validateHeader));

app.listen(3000, "0.0.0.0");
