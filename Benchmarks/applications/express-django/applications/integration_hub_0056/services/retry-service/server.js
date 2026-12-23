const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const queueRetry = require("./retry_queue").queueRetry;
const verifyReceipt = require("./verify_receipt").verifyReceipt;
const compactSnapshot = require("./compact_snapshot").compactSnapshot;
const collectThreshold = require("./collect_threshold").collectThreshold;
const validateRecord = require("./validate_record").validateRecord;
const collectWindow = require("./collect_window").collectWindow;
const publishHeader = require("./publish_header").publishHeader;
const resolveSnapshot = require("./resolve_snapshot").resolveSnapshot;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/queueRetry", handler: queueRetry },
  { path: "/verifyReceipt", handler: verifyReceipt },
  { path: "/compactSnapshot", handler: compactSnapshot },
  { path: "/collectThreshold", handler: collectThreshold },
  { path: "/validateRecord", handler: validateRecord },
  { path: "/collectWindow", handler: collectWindow },
  { path: "/publishHeader", handler: publishHeader },
  { path: "/resolveSnapshot", handler: resolveSnapshot },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
