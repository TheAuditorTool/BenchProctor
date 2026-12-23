const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const schedulePayout = require("./payout_schedule").schedulePayout;
const buildDigest = require("./build_digest").buildDigest;
const verifyPayout = require("./verify_payout").verifyPayout;
const loadRoster = require("./load_roster").loadRoster;
const auditDispute = require("./audit_dispute").auditDispute;
const resolveConfig = require("./resolve_config").resolveConfig;
const annotateCheckpoint = require("./annotate_checkpoint").annotateCheckpoint;
const renderReceipt = require("./render_receipt").renderReceipt;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/schedulePayout", express.Router({ mergeParams: true }).post("/", schedulePayout));
app.use("/buildDigest/:id", express.Router({ mergeParams: true }).post("/", buildDigest));
app.use("/verifyPayout", express.Router({ mergeParams: true }).post("/", verifyPayout));
app.use("/loadRoster", express.Router({ mergeParams: true }).post("/", loadRoster));
app.use("/auditDispute", express.Router({ mergeParams: true }).post("/", auditDispute));
app.use("/resolveConfig", express.Router({ mergeParams: true }).post("/", resolveConfig));
app.use("/annotateCheckpoint", express.Router({ mergeParams: true }).post("/", annotateCheckpoint));
app.use("/renderReceipt", express.Router({ mergeParams: true }).post("/", renderReceipt));

app.listen(3000, "0.0.0.0");
