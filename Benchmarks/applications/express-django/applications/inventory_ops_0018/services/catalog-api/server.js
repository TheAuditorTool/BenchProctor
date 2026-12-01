const express = require("express");
const session = require("express-session");

const lookupSku = require("./sku_lookup").lookupSku;
const publishRecord = require("./publish_record").publishRecord;
const loadProfile = require("./load_profile").loadProfile;
const validateReceipt = require("./validate_receipt").validateReceipt;
const publishManifest = require("./publish_manifest").publishManifest;
const enrichReceipt = require("./enrich_receipt").enrichReceipt;
const pruneStock = require("./prune_stock").pruneStock;
const pruneConfig = require("./prune_config").pruneConfig;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/lookupSku", route(lookupSku));
app.post("/publishRecord", route(publishRecord));
app.post("/loadProfile", route(loadProfile));
app.post("/validateReceipt", route(validateReceipt));
app.post("/publishManifest", route(publishManifest));
app.post("/enrichReceipt", route(enrichReceipt));
app.post("/pruneStock", route(pruneStock));
app.post("/pruneConfig", route(pruneConfig));

app.listen(3000, "0.0.0.0");
