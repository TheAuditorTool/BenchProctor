const express = require("express");
const session = require("express-session");
const multer = require("multer");

const validateAddress = require("./address_validate").validateAddress;
const loadLedger = require("./load_ledger").loadLedger;
const fetchShipment = require("./fetch_shipment").fetchShipment;
const rotateProfile = require("./rotate_profile").rotateProfile;
const verifyCarrier = require("./verify_carrier").verifyCarrier;
const pruneConfig = require("./prune_config").pruneConfig;
const mergeWindow = require("./merge_window").mergeWindow;
const normalizeWindow = require("./normalize_window").normalizeWindow;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/validateAddress", route(validateAddress));
app.post("/loadLedger", route(loadLedger));
app.post("/fetchShipment", route(fetchShipment));
app.post("/rotateProfile", route(rotateProfile));
app.post("/verifyCarrier", route(verifyCarrier));
app.post("/pruneConfig", route(pruneConfig));
app.post("/mergeWindow", route(mergeWindow));
app.post("/normalizeWindow", route(normalizeWindow));

app.listen(3000, "0.0.0.0");
