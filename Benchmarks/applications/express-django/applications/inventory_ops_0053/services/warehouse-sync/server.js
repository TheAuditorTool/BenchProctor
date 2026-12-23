const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const syncWarehouse = require("./warehouse_sync").syncWarehouse;
const pruneStock = require("./prune_stock").pruneStock;
const enrichSchedule = require("./enrich_schedule").enrichSchedule;
const resolveWindow = require("./resolve_window").resolveWindow;
const archivePolicy = require("./archive_policy").archivePolicy;
const compactReservation = require("./compact_reservation").compactReservation;
const verifyStock = require("./verify_stock").verifyStock;
const auditHeader = require("./audit_header").auditHeader;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/syncWarehouse", handler: route(syncWarehouse) },
  { path: "/pruneStock", handler: route(pruneStock) },
  { path: "/enrichSchedule", handler: route(enrichSchedule) },
  { path: "/resolveWindow", handler: route(resolveWindow) },
  { path: "/archivePolicy", handler: route(archivePolicy) },
  { path: "/compactReservation", handler: route(compactReservation) },
  { path: "/verifyStock", handler: route(verifyStock) },
  { path: "/auditHeader", handler: route(auditHeader) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
