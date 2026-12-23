const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const registerService = require("./service_register").registerService;
const normalizeSecret = require("./normalize_secret").normalizeSecret;
const fetchTenant = require("./fetch_tenant").fetchTenant;
const enrichSnapshot = require("./enrich_snapshot").enrichSnapshot;
const verifyBatch = require("./verify_batch").verifyBatch;
const archiveSummary = require("./archive_summary").archiveSummary;
const verifyWindow = require("./verify_window").verifyWindow;
const exportTenant = require("./export_tenant").exportTenant;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/registerService", registerService);
app.post("/normalizeSecret", normalizeSecret);
app.post("/fetchTenant", fetchTenant);
app.post("/enrichSnapshot", enrichSnapshot);
app.post("/verifyBatch", verifyBatch);
app.post("/archiveSummary", archiveSummary);
app.post("/verifyWindow", verifyWindow);
app.post("/exportTenant", exportTenant);

app.listen(3000, "0.0.0.0");
