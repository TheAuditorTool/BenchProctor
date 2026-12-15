const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const createLabel = require("./label_create").createLabel;
const summarizeReport = require("./summarize_report").summarizeReport;
const compactCarrier = require("./compact_carrier").compactCarrier;
const publishSchedule = require("./publish_schedule").publishSchedule;
const auditShipment = require("./audit_shipment").auditShipment;
const enrichConfig = require("./enrich_config").enrichConfig;
const formatSchedule = require("./format_schedule").formatSchedule;
const exportCarrier = require("./export_carrier").exportCarrier;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/createLabel", handler: createLabel },
  { path: "/summarizeReport", handler: summarizeReport },
  { path: "/compactCarrier", handler: compactCarrier },
  { path: "/publishSchedule", handler: publishSchedule },
  { path: "/auditShipment", handler: auditShipment },
  { path: "/enrichConfig", handler: enrichConfig },
  { path: "/formatSchedule", handler: formatSchedule },
  { path: "/exportCarrier", handler: exportCarrier },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
