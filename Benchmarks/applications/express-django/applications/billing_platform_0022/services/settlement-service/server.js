const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const runSettlement = require("./settlement_batch").runSettlement;
const summarizeDigest = require("./summarize_digest").summarizeDigest;
const renderInvoice = require("./render_invoice").renderInvoice;
const collectDunning = require("./collect_dunning").collectDunning;
const pruneCharge = require("./prune_charge").pruneCharge;
const publishHeader = require("./publish_header").publishHeader;
const annotateConfig = require("./annotate_config").annotateConfig;
const buildHeader = require("./build_header").buildHeader;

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
app.route("/runSettlement").post(runSettlement);
app.route("/summarizeDigest").post(summarizeDigest);
app.route("/renderInvoice").post(renderInvoice);
app.route("/collectDunning").post(collectDunning);
app.route("/pruneCharge").post(pruneCharge);
app.route("/publishHeader").post(publishHeader);
app.route("/annotateConfig/:id").post(annotateConfig);
app.route("/buildHeader").post(buildHeader);

app.listen(3000, "0.0.0.0");
