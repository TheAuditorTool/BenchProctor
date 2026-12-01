const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const lookupOrder = require("./order_lookup").lookupOrder;
const loadReceipt = require("./load_receipt").loadReceipt;
const verifyBundle = require("./verify_bundle").verifyBundle;
const formatFulfillment = require("./format_fulfillment").formatFulfillment;
const mergeCart = require("./merge_cart").mergeCart;
const validateManifest = require("./validate_manifest").validateManifest;
const buildManifest = require("./build_manifest").buildManifest;
const collectConfig = require("./collect_config").collectConfig;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/lookupOrder", lookupOrder);
app.post("/loadReceipt", loadReceipt);
app.post("/verifyBundle", verifyBundle);
app.post("/formatFulfillment", formatFulfillment);
app.post("/mergeCart", mergeCart);
app.post("/validateManifest", validateManifest);
app.post("/buildManifest", buildManifest);
app.post("/collectConfig", collectConfig);

app.listen(3000, "0.0.0.0");
