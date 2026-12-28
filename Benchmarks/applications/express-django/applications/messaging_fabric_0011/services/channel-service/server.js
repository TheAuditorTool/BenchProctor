const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const provisionChannel = require("./channel_provision").provisionChannel;
const normalizeMessage = require("./normalize_message").normalizeMessage;
const loadRecord = require("./load_record").loadRecord;
const fetchSubscription = require("./fetch_subscription").fetchSubscription;
const fetchSchedule = require("./fetch_schedule").fetchSchedule;
const validateDelivery = require("./validate_delivery").validateDelivery;
const buildSchedule = require("./build_schedule").buildSchedule;
const compactMessage = require("./compact_message").compactMessage;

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
app.post("/provisionChannel", provisionChannel);
app.post("/normalizeMessage", normalizeMessage);
app.post("/loadRecord", loadRecord);
app.post("/fetchSubscription", fetchSubscription);
app.post("/fetchSchedule", fetchSchedule);
app.post("/validateDelivery", validateDelivery);
app.post("/buildSchedule", buildSchedule);
app.post("/compactMessage", compactMessage);

app.listen(3000, "0.0.0.0");
