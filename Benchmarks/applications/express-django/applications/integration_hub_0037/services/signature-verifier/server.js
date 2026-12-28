const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const verifySignature = require("./signature_verify").verifySignature;
const exportDigest = require("./export_digest").exportDigest;
const compactCheckpoint = require("./compact_checkpoint").compactCheckpoint;
const enrichBundle = require("./enrich_bundle").enrichBundle;
const exportPartner = require("./export_partner").exportPartner;
const renderRecord = require("./render_record").renderRecord;
const formatProfile = require("./format_profile").formatProfile;
const resolveWebhook = require("./resolve_webhook").resolveWebhook;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/verifySignature", express.Router({ mergeParams: true }).post("/", verifySignature));
app.use("/exportDigest", express.Router({ mergeParams: true }).post("/", exportDigest));
app.use("/compactCheckpoint/:id", express.Router({ mergeParams: true }).post("/", compactCheckpoint));
app.use("/enrichBundle", express.Router({ mergeParams: true }).post("/", enrichBundle));
app.use("/exportPartner", express.Router({ mergeParams: true }).post("/", exportPartner));
app.use("/renderRecord", express.Router({ mergeParams: true }).post("/", renderRecord));
app.use("/formatProfile", express.Router({ mergeParams: true }).post("/", formatProfile));
app.use("/resolveWebhook", express.Router({ mergeParams: true }).post("/", resolveWebhook));

app.listen(3000, "0.0.0.0");
