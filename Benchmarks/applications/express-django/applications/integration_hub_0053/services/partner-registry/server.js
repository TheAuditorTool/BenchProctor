const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const registerPartner = require("./partner_register").registerPartner;
const enrichReceipt = require("./enrich_receipt").enrichReceipt;
const archiveSnapshot = require("./archive_snapshot").archiveSnapshot;
const summarizeMapping = require("./summarize_mapping").summarizeMapping;
const rotateReport = require("./rotate_report").rotateReport;
const renderReport = require("./render_report").renderReport;
const enrichWebhook = require("./enrich_webhook").enrichWebhook;
const fetchWebhook = require("./fetch_webhook").fetchWebhook;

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
app.route("/registerPartner").post(registerPartner);
app.route("/enrichReceipt").post(enrichReceipt);
app.route("/archiveSnapshot").post(archiveSnapshot);
app.route("/summarizeMapping").post(summarizeMapping);
app.route("/rotateReport").post(rotateReport);
app.route("/renderReport").post(renderReport);
app.route("/enrichWebhook").post(enrichWebhook);
app.route("/fetchWebhook").post(fetchWebhook);

app.listen(3000, "0.0.0.0");
