const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const saveRevision = require("./revision_save").saveRevision;
const annotateSyndication = require("./annotate_syndication").annotateSyndication;
const collectRoster = require("./collect_roster").collectRoster;
const fetchReceipt = require("./fetch_receipt").fetchReceipt;
const renderIndex = require("./render_index").renderIndex;
const renderTaxonomy = require("./render_taxonomy").renderTaxonomy;
const pruneRecord = require("./prune_record").pruneRecord;
const auditSyndication = require("./audit_syndication").auditSyndication;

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
app.post("/saveRevision", route(saveRevision));
app.post("/annotateSyndication", route(annotateSyndication));
app.post("/collectRoster", route(collectRoster));
app.post("/fetchReceipt", route(fetchReceipt));
app.post("/renderIndex", route(renderIndex));
app.post("/renderTaxonomy", route(renderTaxonomy));
app.post("/pruneRecord", route(pruneRecord));
app.post("/auditSyndication/:id", route(auditSyndication));

app.listen(3000, "0.0.0.0");
