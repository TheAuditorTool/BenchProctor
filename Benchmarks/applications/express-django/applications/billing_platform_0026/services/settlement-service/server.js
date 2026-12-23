const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const runSettlement = require("./settlement_batch").runSettlement;
const compactCharge = require("./compact_charge").compactCharge;
const enrichDunning = require("./enrich_dunning").enrichDunning;
const buildSnapshot = require("./build_snapshot").buildSnapshot;
const buildBundle = require("./build_bundle").buildBundle;
const publishCharge = require("./publish_charge").publishCharge;
const summarizePolicy = require("./summarize_policy").summarizePolicy;
const summarizeStatement = require("./summarize_statement").summarizeStatement;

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
app.route("/runSettlement").post(route(runSettlement));
app.route("/compactCharge").post(route(compactCharge));
app.route("/enrichDunning").post(route(enrichDunning));
app.route("/buildSnapshot").post(route(buildSnapshot));
app.route("/buildBundle").post(route(buildBundle));
app.route("/publishCharge").post(route(publishCharge));
app.route("/summarizePolicy").post(route(summarizePolicy));
app.route("/summarizeStatement").post(route(summarizeStatement));

app.listen(3000, "0.0.0.0");
