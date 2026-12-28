const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const applyWatermark = require("./watermark_apply").applyWatermark;
const pruneWindow = require("./prune_window").pruneWindow;
const summarizeManifest = require("./summarize_manifest").summarizeManifest;
const mergeCaption = require("./merge_caption").mergeCaption;
const summarizeProfile = require("./summarize_profile").summarizeProfile;
const exportReceipt = require("./export_receipt").exportReceipt;
const mergeWindow = require("./merge_window").mergeWindow;
const annotateSummary = require("./annotate_summary").annotateSummary;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/applyWatermark/:id", express.Router({ mergeParams: true }).post("/", route(applyWatermark)));
app.use("/pruneWindow/:id", express.Router({ mergeParams: true }).post("/", route(pruneWindow)));
app.use("/summarizeManifest", express.Router({ mergeParams: true }).post("/", route(summarizeManifest)));
app.use("/mergeCaption", express.Router({ mergeParams: true }).post("/", route(mergeCaption)));
app.use("/summarizeProfile", express.Router({ mergeParams: true }).post("/", route(summarizeProfile)));
app.use("/exportReceipt", express.Router({ mergeParams: true }).post("/", route(exportReceipt)));
app.use("/mergeWindow", express.Router({ mergeParams: true }).post("/", route(mergeWindow)));
app.use("/annotateSummary", express.Router({ mergeParams: true }).post("/", route(annotateSummary)));

app.listen(3000, "0.0.0.0");
