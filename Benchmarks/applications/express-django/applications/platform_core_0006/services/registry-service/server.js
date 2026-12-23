const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const registerService = require("./service_register").registerService;
const pruneHeader = require("./prune_header").pruneHeader;
const buildBatch = require("./build_batch").buildBatch;
const pruneConfig = require("./prune_config").pruneConfig;
const validateRoster = require("./validate_roster").validateRoster;
const formatIndex = require("./format_index").formatIndex;
const fetchReceipt = require("./fetch_receipt").fetchReceipt;
const archiveThreshold = require("./archive_threshold").archiveThreshold;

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
app.route("/registerService").post(registerService);
app.route("/pruneHeader").post(pruneHeader);
app.route("/buildBatch").post(buildBatch);
app.route("/pruneConfig").post(pruneConfig);
app.route("/validateRoster").post(validateRoster);
app.route("/formatIndex").post(formatIndex);
app.route("/fetchReceipt/:id").post(fetchReceipt);
app.route("/archiveThreshold/:id").post(archiveThreshold);

app.listen(3000, "0.0.0.0");
