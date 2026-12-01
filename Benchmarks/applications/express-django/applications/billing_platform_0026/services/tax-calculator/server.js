const express = require("express");
const session = require("express-session");
const multer = require("multer");

const computeTax = require("./tax_rate").computeTax;
const renderBatch = require("./render_batch").renderBatch;
const compactProfile = require("./compact_profile").compactProfile;
const pruneInvoice = require("./prune_invoice").pruneInvoice;
const exportCheckpoint = require("./export_checkpoint").exportCheckpoint;
const enrichSummary = require("./enrich_summary").enrichSummary;
const publishLedger = require("./publish_ledger").publishLedger;
const renderPolicy = require("./render_policy").renderPolicy;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/computeTax", route(computeTax));
app.post("/renderBatch", route(renderBatch));
app.post("/compactProfile", route(compactProfile));
app.post("/pruneInvoice", route(pruneInvoice));
app.post("/exportCheckpoint", route(exportCheckpoint));
app.post("/enrichSummary", route(enrichSummary));
app.post("/publishLedger", route(publishLedger));
app.post("/renderPolicy", route(renderPolicy));

app.listen(3000, "0.0.0.0");
