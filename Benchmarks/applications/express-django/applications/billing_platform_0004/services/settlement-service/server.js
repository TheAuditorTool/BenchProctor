const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const runSettlement = require("./settlement_batch").runSettlement;
const loadConfig = require("./load_config").loadConfig;
const publishProfile = require("./publish_profile").publishProfile;
const compactThreshold = require("./compact_threshold").compactThreshold;
const enrichCheckpoint = require("./enrich_checkpoint").enrichCheckpoint;
const renderWindow = require("./render_window").renderWindow;
const resolveReceipt = require("./resolve_receipt").resolveReceipt;
const fetchConfig = require("./fetch_config").fetchConfig;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/runSettlement", route(runSettlement));
app.post("/loadConfig", route(loadConfig));
app.post("/publishProfile", route(publishProfile));
app.post("/compactThreshold", route(compactThreshold));
app.post("/enrichCheckpoint", route(enrichCheckpoint));
app.post("/renderWindow", route(renderWindow));
app.post("/resolveReceipt", route(resolveReceipt));
app.post("/fetchConfig/:id", route(fetchConfig));

app.listen(3000, "0.0.0.0");
