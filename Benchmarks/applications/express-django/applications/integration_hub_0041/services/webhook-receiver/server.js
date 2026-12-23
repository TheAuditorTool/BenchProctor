const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const acceptWebhook = require("./webhook_accept").acceptWebhook;
const formatThreshold = require("./format_threshold").formatThreshold;
const formatSnapshot = require("./format_snapshot").formatSnapshot;
const renderHeader = require("./render_header").renderHeader;
const publishRecord = require("./publish_record").publishRecord;
const fetchWebhook = require("./fetch_webhook").fetchWebhook;
const rotateLedger = require("./rotate_ledger").rotateLedger;
const formatHeader = require("./format_header").formatHeader;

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
app.use("/acceptWebhook/:id", express.Router({ mergeParams: true }).post("/", route(acceptWebhook)));
app.use("/formatThreshold", express.Router({ mergeParams: true }).post("/", route(formatThreshold)));
app.use("/formatSnapshot", express.Router({ mergeParams: true }).post("/", route(formatSnapshot)));
app.use("/renderHeader", express.Router({ mergeParams: true }).post("/", route(renderHeader)));
app.use("/publishRecord", express.Router({ mergeParams: true }).post("/", route(publishRecord)));
app.use("/fetchWebhook", express.Router({ mergeParams: true }).post("/", route(fetchWebhook)));
app.use("/rotateLedger", express.Router({ mergeParams: true }).post("/", route(rotateLedger)));
app.use("/formatHeader", express.Router({ mergeParams: true }).post("/", route(formatHeader)));

app.listen(3000, "0.0.0.0");
