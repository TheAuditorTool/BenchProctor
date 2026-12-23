const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const searchKnowledge = require("./knowledge_search").searchKnowledge;
const compactIndex = require("./compact_index").compactIndex;
const renderTicket = require("./render_ticket").renderTicket;
const publishHeader = require("./publish_header").publishHeader;
const archiveWindow = require("./archive_window").archiveWindow;
const resolveCheckpoint = require("./resolve_checkpoint").resolveCheckpoint;
const verifyDigest = require("./verify_digest").verifyDigest;
const mergeCheckpoint = require("./merge_checkpoint").mergeCheckpoint;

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/searchKnowledge").post(searchKnowledge);
app.route("/compactIndex").post(compactIndex);
app.route("/renderTicket").post(renderTicket);
app.route("/publishHeader").post(publishHeader);
app.route("/archiveWindow").post(archiveWindow);
app.route("/resolveCheckpoint").post(resolveCheckpoint);
app.route("/verifyDigest").post(verifyDigest);
app.route("/mergeCheckpoint").post(mergeCheckpoint);

app.listen(3000, "0.0.0.0");
