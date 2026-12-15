const express = require("express");
const session = require("express-session");

const provisionChannel = require("./channel_provision").provisionChannel;
const rotateSnapshot = require("./rotate_snapshot").rotateSnapshot;
const summarizeThreshold = require("./summarize_threshold").summarizeThreshold;
const compactSummary = require("./compact_summary").compactSummary;
const normalizeThreshold = require("./normalize_threshold").normalizeThreshold;
const rotateDigest = require("./rotate_digest").rotateDigest;
const buildDelivery = require("./build_delivery").buildDelivery;
const summarizeBatch = require("./summarize_batch").summarizeBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/provisionChannel").post(provisionChannel);
app.route("/rotateSnapshot").post(rotateSnapshot);
app.route("/summarizeThreshold").post(summarizeThreshold);
app.route("/compactSummary").post(compactSummary);
app.route("/normalizeThreshold").post(normalizeThreshold);
app.route("/rotateDigest").post(rotateDigest);
app.route("/buildDelivery").post(buildDelivery);
app.route("/summarizeBatch").post(summarizeBatch);

app.listen(3000, "0.0.0.0");
