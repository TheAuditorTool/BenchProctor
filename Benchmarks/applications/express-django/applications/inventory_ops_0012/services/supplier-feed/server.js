const express = require("express");
const session = require("express-session");
const multer = require("multer");

const pullSupplierFeed = require("./supplier_feed").pullSupplierFeed;
const annotateLedger = require("./annotate_ledger").annotateLedger;
const loadReservation = require("./load_reservation").loadReservation;
const normalizeIndex = require("./normalize_index").normalizeIndex;
const summarizeWindow = require("./summarize_window").summarizeWindow;
const pruneThreshold = require("./prune_threshold").pruneThreshold;
const validateStock = require("./validate_stock").validateStock;
const annotateBatch = require("./annotate_batch").annotateBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/pullSupplierFeed", express.Router({ mergeParams: true }).post("/", pullSupplierFeed));
app.use("/annotateLedger", express.Router({ mergeParams: true }).post("/", annotateLedger));
app.use("/loadReservation", express.Router({ mergeParams: true }).post("/", loadReservation));
app.use("/normalizeIndex", express.Router({ mergeParams: true }).post("/", normalizeIndex));
app.use("/summarizeWindow", express.Router({ mergeParams: true }).post("/", summarizeWindow));
app.use("/pruneThreshold", express.Router({ mergeParams: true }).post("/", pruneThreshold));
app.use("/validateStock/:id", express.Router({ mergeParams: true }).post("/", validateStock));
app.use("/annotateBatch", express.Router({ mergeParams: true }).post("/", annotateBatch));

app.listen(3000, "0.0.0.0");
