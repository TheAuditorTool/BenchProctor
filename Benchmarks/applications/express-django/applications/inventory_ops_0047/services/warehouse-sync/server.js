const express = require("express");
const session = require("express-session");
const multer = require("multer");

const syncWarehouse = require("./warehouse_sync").syncWarehouse;
const exportCheckpoint = require("./export_checkpoint").exportCheckpoint;
const normalizePolicy = require("./normalize_policy").normalizePolicy;
const exportSummary = require("./export_summary").exportSummary;
const resolveStock = require("./resolve_stock").resolveStock;
const renderHeader = require("./render_header").renderHeader;
const formatStock = require("./format_stock").formatStock;
const buildBatch = require("./build_batch").buildBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/syncWarehouse", express.Router({ mergeParams: true }).post("/", syncWarehouse));
app.use("/exportCheckpoint", express.Router({ mergeParams: true }).post("/", exportCheckpoint));
app.use("/normalizePolicy", express.Router({ mergeParams: true }).post("/", normalizePolicy));
app.use("/exportSummary", express.Router({ mergeParams: true }).post("/", exportSummary));
app.use("/resolveStock", express.Router({ mergeParams: true }).post("/", resolveStock));
app.use("/renderHeader", express.Router({ mergeParams: true }).post("/", renderHeader));
app.use("/formatStock", express.Router({ mergeParams: true }).post("/", formatStock));
app.use("/buildBatch", express.Router({ mergeParams: true }).post("/", buildBatch));

app.listen(3000, "0.0.0.0");
