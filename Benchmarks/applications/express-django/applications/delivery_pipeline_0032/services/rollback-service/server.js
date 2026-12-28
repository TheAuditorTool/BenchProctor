const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const triggerRollback = require("./rollback_trigger").triggerRollback;
const collectBatch = require("./collect_batch").collectBatch;
const collectThreshold = require("./collect_threshold").collectThreshold;
const loadCanary = require("./load_canary").loadCanary;
const compactApproval = require("./compact_approval").compactApproval;
const verifyThreshold = require("./verify_threshold").verifyThreshold;
const verifySnapshot = require("./verify_snapshot").verifySnapshot;
const auditSchedule = require("./audit_schedule").auditSchedule;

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
const ROUTES = [
  { path: "/triggerRollback", handler: triggerRollback },
  { path: "/collectBatch/:id", handler: collectBatch },
  { path: "/collectThreshold", handler: collectThreshold },
  { path: "/loadCanary", handler: loadCanary },
  { path: "/compactApproval", handler: compactApproval },
  { path: "/verifyThreshold/:id", handler: verifyThreshold },
  { path: "/verifySnapshot", handler: verifySnapshot },
  { path: "/auditSchedule", handler: auditSchedule },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
