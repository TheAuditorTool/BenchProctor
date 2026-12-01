const express = require("express");
const session = require("express-session");

const queueFulfillment = require("./fulfillment_queue").queueFulfillment;
const normalizeRecord = require("./normalize_record").normalizeRecord;
const collectCart = require("./collect_cart").collectCart;
const resolveSnapshot = require("./resolve_snapshot").resolveSnapshot;
const reconcileReceipt = require("./reconcile_receipt").reconcileReceipt;
const archiveRecord = require("./archive_record").archiveRecord;
const fetchBundle = require("./fetch_bundle").fetchBundle;
const verifyIndex = require("./verify_index").verifyIndex;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/queueFulfillment", queueFulfillment);
app.post("/normalizeRecord", normalizeRecord);
app.post("/collectCart", collectCart);
app.post("/resolveSnapshot", resolveSnapshot);
app.post("/reconcileReceipt", reconcileReceipt);
app.post("/archiveRecord", archiveRecord);
app.post("/fetchBundle", fetchBundle);
app.post("/verifyIndex", verifyIndex);

app.listen(3000, "0.0.0.0");
