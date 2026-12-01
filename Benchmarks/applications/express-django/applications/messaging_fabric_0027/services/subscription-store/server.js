const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const manageSubscription = require("./subscription_manage").manageSubscription;
const pruneDelivery = require("./prune_delivery").pruneDelivery;
const archiveDelivery = require("./archive_delivery").archiveDelivery;
const mergePolicy = require("./merge_policy").mergePolicy;
const normalizeHeader = require("./normalize_header").normalizeHeader;
const formatLedger = require("./format_ledger").formatLedger;
const mergeReceipt = require("./merge_receipt").mergeReceipt;
const auditDelivery = require("./audit_delivery").auditDelivery;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/manageSubscription/:id", route(manageSubscription));
app.post("/pruneDelivery", route(pruneDelivery));
app.post("/archiveDelivery", route(archiveDelivery));
app.post("/mergePolicy", route(mergePolicy));
app.post("/normalizeHeader", route(normalizeHeader));
app.post("/formatLedger", route(formatLedger));
app.post("/mergeReceipt", route(mergeReceipt));
app.post("/auditDelivery/:id", route(auditDelivery));

app.listen(3000, "0.0.0.0");
