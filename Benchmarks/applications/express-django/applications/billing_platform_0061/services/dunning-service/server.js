const express = require("express");
const session = require("express-session");

const sendDunningNotice = require("./dunning_notice").sendDunningNotice;
const loadPolicy = require("./load_policy").loadPolicy;
const mergeStatement = require("./merge_statement").mergeStatement;
const exportLedger = require("./export_ledger").exportLedger;
const verifyDigest = require("./verify_digest").verifyDigest;
const summarizeCheckpoint = require("./summarize_checkpoint").summarizeCheckpoint;
const annotateReceipt = require("./annotate_receipt").annotateReceipt;
const collectBatch = require("./collect_batch").collectBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/sendDunningNotice").post(route(sendDunningNotice));
app.route("/loadPolicy").post(route(loadPolicy));
app.route("/mergeStatement").post(route(mergeStatement));
app.route("/exportLedger").post(route(exportLedger));
app.route("/verifyDigest").post(route(verifyDigest));
app.route("/summarizeCheckpoint").post(route(summarizeCheckpoint));
app.route("/annotateReceipt").post(route(annotateReceipt));
app.route("/collectBatch").post(route(collectBatch));

app.listen(3000, "0.0.0.0");
