const express = require("express");
const session = require("express-session");

const applyPromo = require("./promo_apply").applyPromo;
const exportOrder = require("./export_order").exportOrder;
const fetchRecord = require("./fetch_record").fetchRecord;
const validateSnapshot = require("./validate_snapshot").validateSnapshot;
const summarizeIndex = require("./summarize_index").summarizeIndex;
const formatReceipt = require("./format_receipt").formatReceipt;
const loadOrder = require("./load_order").loadOrder;
const pruneLedger = require("./prune_ledger").pruneLedger;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/applyPromo", route(applyPromo));
app.post("/exportOrder", route(exportOrder));
app.post("/fetchRecord", route(fetchRecord));
app.post("/validateSnapshot", route(validateSnapshot));
app.post("/summarizeIndex", route(summarizeIndex));
app.post("/formatReceipt", route(formatReceipt));
app.post("/loadOrder", route(loadOrder));
app.post("/pruneLedger", route(pruneLedger));

app.listen(3000, "0.0.0.0");
