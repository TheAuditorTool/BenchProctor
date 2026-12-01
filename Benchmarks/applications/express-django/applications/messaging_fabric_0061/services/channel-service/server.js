const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const provisionChannel = require("./channel_provision").provisionChannel;
const compactReceipt = require("./compact_receipt").compactReceipt;
const fetchCheckpoint = require("./fetch_checkpoint").fetchCheckpoint;
const normalizeReceipt = require("./normalize_receipt").normalizeReceipt;
const archiveBundle = require("./archive_bundle").archiveBundle;
const summarizeBatch = require("./summarize_batch").summarizeBatch;
const buildBundle = require("./build_bundle").buildBundle;
const enrichDelivery = require("./enrich_delivery").enrichDelivery;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/provisionChannel", route(provisionChannel));
app.post("/compactReceipt", route(compactReceipt));
app.post("/fetchCheckpoint", route(fetchCheckpoint));
app.post("/normalizeReceipt", route(normalizeReceipt));
app.post("/archiveBundle", route(archiveBundle));
app.post("/summarizeBatch", route(summarizeBatch));
app.post("/buildBundle", route(buildBundle));
app.post("/enrichDelivery", route(enrichDelivery));

app.listen(3000, "0.0.0.0");
