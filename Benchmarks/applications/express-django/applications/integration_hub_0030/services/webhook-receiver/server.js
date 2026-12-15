const express = require("express");
const session = require("express-session");

const acceptWebhook = require("./webhook_accept").acceptWebhook;
const rotateReport = require("./rotate_report").rotateReport;
const buildLedger = require("./build_ledger").buildLedger;
const resolveWindow = require("./resolve_window").resolveWindow;
const fetchRoster = require("./fetch_roster").fetchRoster;
const enrichMapping = require("./enrich_mapping").enrichMapping;
const rotateWebhook = require("./rotate_webhook").rotateWebhook;
const collectMapping = require("./collect_mapping").collectMapping;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/acceptWebhook").post(route(acceptWebhook));
app.route("/rotateReport").post(route(rotateReport));
app.route("/buildLedger").post(route(buildLedger));
app.route("/resolveWindow").post(route(resolveWindow));
app.route("/fetchRoster").post(route(fetchRoster));
app.route("/enrichMapping").post(route(enrichMapping));
app.route("/rotateWebhook").post(route(rotateWebhook));
app.route("/collectMapping").post(route(collectMapping));

app.listen(3000, "0.0.0.0");
