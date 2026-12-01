const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const registerPartner = require("./partner_register").registerPartner;
const mergeBatch = require("./merge_batch").mergeBatch;
const loadRecord = require("./load_record").loadRecord;
const auditBatch = require("./audit_batch").auditBatch;
const verifyReceipt = require("./verify_receipt").verifyReceipt;
const loadManifest = require("./load_manifest").loadManifest;
const resolveWindow = require("./resolve_window").resolveWindow;
const reconcileConnector = require("./reconcile_connector").reconcileConnector;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/registerPartner", route(registerPartner));
app.post("/mergeBatch", route(mergeBatch));
app.post("/loadRecord", route(loadRecord));
app.post("/auditBatch", route(auditBatch));
app.post("/verifyReceipt", route(verifyReceipt));
app.post("/loadManifest", route(loadManifest));
app.post("/resolveWindow", route(resolveWindow));
app.post("/reconcileConnector", route(reconcileConnector));

app.listen(3000, "0.0.0.0");
