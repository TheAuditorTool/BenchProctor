const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const sendDunningNotice = require("./dunning_notice").sendDunningNotice;
const publishDunning = require("./publish_dunning").publishDunning;
const exportLedger = require("./export_ledger").exportLedger;
const mergeBatch = require("./merge_batch").mergeBatch;
const enrichHeader = require("./enrich_header").enrichHeader;
const formatRecord = require("./format_record").formatRecord;
const auditRecord = require("./audit_record").auditRecord;
const summarizeRecord = require("./summarize_record").summarizeRecord;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/sendDunningNotice", express.Router({ mergeParams: true }).post("/", sendDunningNotice));
app.use("/publishDunning", express.Router({ mergeParams: true }).post("/", publishDunning));
app.use("/exportLedger", express.Router({ mergeParams: true }).post("/", exportLedger));
app.use("/mergeBatch", express.Router({ mergeParams: true }).post("/", mergeBatch));
app.use("/enrichHeader", express.Router({ mergeParams: true }).post("/", enrichHeader));
app.use("/formatRecord", express.Router({ mergeParams: true }).post("/", formatRecord));
app.use("/auditRecord", express.Router({ mergeParams: true }).post("/", auditRecord));
app.use("/summarizeRecord", express.Router({ mergeParams: true }).post("/", summarizeRecord));

app.listen(3000, "0.0.0.0");
