const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const registerPartner = require("./partner_register").registerPartner;
const resolveWindow = require("./resolve_window").resolveWindow;
const enrichSnapshot = require("./enrich_snapshot").enrichSnapshot;
const summarizeSchedule = require("./summarize_schedule").summarizeSchedule;
const summarizeManifest = require("./summarize_manifest").summarizeManifest;
const mergeDigest = require("./merge_digest").mergeDigest;
const formatWebhook = require("./format_webhook").formatWebhook;
const enrichPartner = require("./enrich_partner").enrichPartner;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/registerPartner", route(registerPartner));
app.post("/resolveWindow", route(resolveWindow));
app.post("/enrichSnapshot", route(enrichSnapshot));
app.post("/summarizeSchedule", route(summarizeSchedule));
app.post("/summarizeManifest", route(summarizeManifest));
app.post("/mergeDigest", route(mergeDigest));
app.post("/formatWebhook", route(formatWebhook));
app.post("/enrichPartner", route(enrichPartner));

app.listen(3000, "0.0.0.0");
