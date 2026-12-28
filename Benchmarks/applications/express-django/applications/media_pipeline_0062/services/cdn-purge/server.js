const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const purgeCdn = require("./cdn_purge").purgeCdn;
const resolveIndex = require("./resolve_index").resolveIndex;
const exportThreshold = require("./export_threshold").exportThreshold;
const pruneProfile = require("./prune_profile").pruneProfile;
const fetchRendition = require("./fetch_rendition").fetchRendition;
const summarizeProfile = require("./summarize_profile").summarizeProfile;
const pruneLedger = require("./prune_ledger").pruneLedger;
const loadThreshold = require("./load_threshold").loadThreshold;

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
app.route("/purgeCdn").post(purgeCdn);
app.route("/resolveIndex/:id").post(resolveIndex);
app.route("/exportThreshold").post(exportThreshold);
app.route("/pruneProfile").post(pruneProfile);
app.route("/fetchRendition").post(fetchRendition);
app.route("/summarizeProfile").post(summarizeProfile);
app.route("/pruneLedger").post(pruneLedger);
app.route("/loadThreshold").post(loadThreshold);

app.listen(3000, "0.0.0.0");
