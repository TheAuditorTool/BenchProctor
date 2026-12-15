const express = require("express");
const session = require("express-session");
const multer = require("multer");

const lookupOrder = require("./order_lookup").lookupOrder;
const rotateReceipt = require("./rotate_receipt").rotateReceipt;
const auditDigest = require("./audit_digest").auditDigest;
const exportProfile = require("./export_profile").exportProfile;
const annotatePromotion = require("./annotate_promotion").annotatePromotion;
const summarizeProfile = require("./summarize_profile").summarizeProfile;
const mergeManifest = require("./merge_manifest").mergeManifest;
const loadRecord = require("./load_record").loadRecord;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/lookupOrder").post(route(lookupOrder));
app.route("/rotateReceipt").post(route(rotateReceipt));
app.route("/auditDigest").post(route(auditDigest));
app.route("/exportProfile").post(route(exportProfile));
app.route("/annotatePromotion/:id").post(route(annotatePromotion));
app.route("/summarizeProfile").post(route(summarizeProfile));
app.route("/mergeManifest/:id").post(route(mergeManifest));
app.route("/loadRecord").post(route(loadRecord));

app.listen(3000, "0.0.0.0");
