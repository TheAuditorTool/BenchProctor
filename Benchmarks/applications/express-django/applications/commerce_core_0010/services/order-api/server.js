const express = require("express");
const session = require("express-session");

const placeOrder = require("./order_submit").placeOrder;
const auditDigest = require("./audit_digest").auditDigest;
const auditOrder = require("./audit_order").auditOrder;
const normalizeOrder = require("./normalize_order").normalizeOrder;
const buildSummary = require("./build_summary").buildSummary;
const renderOrder = require("./render_order").renderOrder;
const pruneCart = require("./prune_cart").pruneCart;
const formatBundle = require("./format_bundle").formatBundle;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/placeOrder", route(placeOrder));
app.post("/auditDigest", route(auditDigest));
app.post("/auditOrder", route(auditOrder));
app.post("/normalizeOrder", route(normalizeOrder));
app.post("/buildSummary", route(buildSummary));
app.post("/renderOrder", route(renderOrder));
app.post("/pruneCart", route(pruneCart));
app.post("/formatBundle", route(formatBundle));

app.listen(3000, "0.0.0.0");
