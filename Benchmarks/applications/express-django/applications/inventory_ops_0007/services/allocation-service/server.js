const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const solveAllocation = require("./allocation_solve").solveAllocation;
const renderStock = require("./render_stock").renderStock;
const publishSnapshot = require("./publish_snapshot").publishSnapshot;
const renderRoster = require("./render_roster").renderRoster;
const validateSupplier = require("./validate_supplier").validateSupplier;
const fetchReport = require("./fetch_report").fetchReport;
const formatHeader = require("./format_header").formatHeader;
const publishCheckpoint = require("./publish_checkpoint").publishCheckpoint;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/solveAllocation", express.Router({ mergeParams: true }).post("/", solveAllocation));
app.use("/renderStock", express.Router({ mergeParams: true }).post("/", renderStock));
app.use("/publishSnapshot", express.Router({ mergeParams: true }).post("/", publishSnapshot));
app.use("/renderRoster", express.Router({ mergeParams: true }).post("/", renderRoster));
app.use("/validateSupplier", express.Router({ mergeParams: true }).post("/", validateSupplier));
app.use("/fetchReport", express.Router({ mergeParams: true }).post("/", fetchReport));
app.use("/formatHeader", express.Router({ mergeParams: true }).post("/", formatHeader));
app.use("/publishCheckpoint/:id", express.Router({ mergeParams: true }).post("/", publishCheckpoint));

app.listen(3000, "0.0.0.0");
