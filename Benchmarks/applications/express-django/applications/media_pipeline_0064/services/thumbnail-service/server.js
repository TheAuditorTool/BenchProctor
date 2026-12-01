const express = require("express");
const session = require("express-session");

const renderThumbnail = require("./thumbnail_render").renderThumbnail;
const compactSnapshot = require("./compact_snapshot").compactSnapshot;
const formatRecord = require("./format_record").formatRecord;
const loadWindow = require("./load_window").loadWindow;
const reconcileReport = require("./reconcile_report").reconcileReport;
const exportWindow = require("./export_window").exportWindow;
const publishStream = require("./publish_stream").publishStream;
const publishHeader = require("./publish_header").publishHeader;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/renderThumbnail", route(renderThumbnail));
app.post("/compactSnapshot", route(compactSnapshot));
app.post("/formatRecord", route(formatRecord));
app.post("/loadWindow", route(loadWindow));
app.post("/reconcileReport", route(reconcileReport));
app.post("/exportWindow", route(exportWindow));
app.post("/publishStream", route(publishStream));
app.post("/publishHeader", route(publishHeader));

app.listen(3000, "0.0.0.0");
