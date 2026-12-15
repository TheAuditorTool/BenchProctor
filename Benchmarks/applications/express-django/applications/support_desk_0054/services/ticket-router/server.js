const express = require("express");
const session = require("express-session");
const multer = require("multer");

const routeTicket = require("./ticket_route").routeTicket;
const validateLedger = require("./validate_ledger").validateLedger;
const renderBundle = require("./render_bundle").renderBundle;
const renderProfile = require("./render_profile").renderProfile;
const verifySummary = require("./verify_summary").verifySummary;
const buildManifest = require("./build_manifest").buildManifest;
const summarizeSurvey = require("./summarize_survey").summarizeSurvey;
const annotatePolicy = require("./annotate_policy").annotatePolicy;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/routeTicket", express.Router({ mergeParams: true }).post("/", route(routeTicket)));
app.use("/validateLedger", express.Router({ mergeParams: true }).post("/", route(validateLedger)));
app.use("/renderBundle", express.Router({ mergeParams: true }).post("/", route(renderBundle)));
app.use("/renderProfile", express.Router({ mergeParams: true }).post("/", route(renderProfile)));
app.use("/verifySummary", express.Router({ mergeParams: true }).post("/", route(verifySummary)));
app.use("/buildManifest", express.Router({ mergeParams: true }).post("/", route(buildManifest)));
app.use("/summarizeSurvey", express.Router({ mergeParams: true }).post("/", route(summarizeSurvey)));
app.use("/annotatePolicy", express.Router({ mergeParams: true }).post("/", route(annotatePolicy)));

app.listen(3000, "0.0.0.0");
