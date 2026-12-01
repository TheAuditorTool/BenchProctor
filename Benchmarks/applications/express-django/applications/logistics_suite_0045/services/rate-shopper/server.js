const express = require("express");
const session = require("express-session");

const shopRate = require("./rate_shop").shopRate;
const publishSummary = require("./publish_summary").publishSummary;
const rotateBundle = require("./rotate_bundle").rotateBundle;
const loadShipment = require("./load_shipment").loadShipment;
const collectDigest = require("./collect_digest").collectDigest;
const loadManifest = require("./load_manifest").loadManifest;
const publishShipment = require("./publish_shipment").publishShipment;
const validateBundle = require("./validate_bundle").validateBundle;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/shopRate/:id", route(shopRate));
app.post("/publishSummary", route(publishSummary));
app.post("/rotateBundle", route(rotateBundle));
app.post("/loadShipment", route(loadShipment));
app.post("/collectDigest", route(collectDigest));
app.post("/loadManifest", route(loadManifest));
app.post("/publishShipment", route(publishShipment));
app.post("/validateBundle", route(validateBundle));

app.listen(3000, "0.0.0.0");
