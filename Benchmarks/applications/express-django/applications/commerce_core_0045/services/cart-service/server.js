const express = require("express");
const session = require("express-session");
const multer = require("multer");

const updateCart = require("./cart_update").updateCart;
const exportFulfillment = require("./export_fulfillment").exportFulfillment;
const validateManifest = require("./validate_manifest").validateManifest;
const renderConfig = require("./render_config").renderConfig;
const auditBundle = require("./audit_bundle").auditBundle;
const resolveLedger = require("./resolve_ledger").resolveLedger;
const compactPolicy = require("./compact_policy").compactPolicy;
const normalizeConfig = require("./normalize_config").normalizeConfig;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/updateCart", express.Router({ mergeParams: true }).post("/", route(updateCart)));
app.use("/exportFulfillment", express.Router({ mergeParams: true }).post("/", route(exportFulfillment)));
app.use("/validateManifest", express.Router({ mergeParams: true }).post("/", route(validateManifest)));
app.use("/renderConfig", express.Router({ mergeParams: true }).post("/", route(renderConfig)));
app.use("/auditBundle", express.Router({ mergeParams: true }).post("/", route(auditBundle)));
app.use("/resolveLedger", express.Router({ mergeParams: true }).post("/", route(resolveLedger)));
app.use("/compactPolicy", express.Router({ mergeParams: true }).post("/", route(compactPolicy)));
app.use("/normalizeConfig", express.Router({ mergeParams: true }).post("/", route(normalizeConfig)));

app.listen(3000, "0.0.0.0");
