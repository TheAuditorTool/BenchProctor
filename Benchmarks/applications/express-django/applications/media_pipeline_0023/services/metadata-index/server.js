const express = require("express");
const session = require("express-session");

const indexMetadata = require("./metadata_index").indexMetadata;
const collectReceipt = require("./collect_receipt").collectReceipt;
const pruneHeader = require("./prune_header").pruneHeader;
const rotateIndex = require("./rotate_index").rotateIndex;
const annotateReceipt = require("./annotate_receipt").annotateReceipt;
const mergeBatch = require("./merge_batch").mergeBatch;
const normalizeConfig = require("./normalize_config").normalizeConfig;
const pruneBatch = require("./prune_batch").pruneBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/indexMetadata", route(indexMetadata));
app.post("/collectReceipt", route(collectReceipt));
app.post("/pruneHeader", route(pruneHeader));
app.post("/rotateIndex/:id", route(rotateIndex));
app.post("/annotateReceipt", route(annotateReceipt));
app.post("/mergeBatch", route(mergeBatch));
app.post("/normalizeConfig", route(normalizeConfig));
app.post("/pruneBatch", route(pruneBatch));

app.listen(3000, "0.0.0.0");
