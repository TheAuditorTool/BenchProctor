const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const recordBounce = require("./bounce_record").recordBounce;
const compactCheckpoint = require("./compact_checkpoint").compactCheckpoint;
const publishDelivery = require("./publish_delivery").publishDelivery;
const resolveMessage = require("./resolve_message").resolveMessage;
const pruneThreshold = require("./prune_threshold").pruneThreshold;
const renderProfile = require("./render_profile").renderProfile;
const validateProfile = require("./validate_profile").validateProfile;
const auditMessage = require("./audit_message").auditMessage;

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
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/recordBounce", handler: route(recordBounce) },
  { path: "/compactCheckpoint", handler: route(compactCheckpoint) },
  { path: "/publishDelivery", handler: route(publishDelivery) },
  { path: "/resolveMessage", handler: route(resolveMessage) },
  { path: "/pruneThreshold", handler: route(pruneThreshold) },
  { path: "/renderProfile", handler: route(renderProfile) },
  { path: "/validateProfile", handler: route(validateProfile) },
  { path: "/auditMessage", handler: route(auditMessage) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
