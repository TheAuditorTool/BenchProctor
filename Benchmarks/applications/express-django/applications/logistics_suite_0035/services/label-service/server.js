const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const createLabel = require("./label_create").createLabel;
const archiveManifest = require("./archive_manifest").archiveManifest;
const annotateWaybill = require("./annotate_waybill").annotateWaybill;
const pruneBundle = require("./prune_bundle").pruneBundle;
const auditShipment = require("./audit_shipment").auditShipment;
const exportDigest = require("./export_digest").exportDigest;
const exportWindow = require("./export_window").exportWindow;
const rotateWaybill = require("./rotate_waybill").rotateWaybill;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/createLabel", createLabel);
app.post("/archiveManifest", archiveManifest);
app.post("/annotateWaybill", annotateWaybill);
app.post("/pruneBundle", pruneBundle);
app.post("/auditShipment", auditShipment);
app.post("/exportDigest", exportDigest);
app.post("/exportWindow", exportWindow);
app.post("/rotateWaybill", rotateWaybill);

app.listen(3000, "0.0.0.0");
