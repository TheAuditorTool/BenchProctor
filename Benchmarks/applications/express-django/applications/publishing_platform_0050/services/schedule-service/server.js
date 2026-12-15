const express = require("express");
const session = require("express-session");
const multer = require("multer");

const schedulePublication = require("./publish_schedule").schedulePublication;
const publishConfig = require("./publish_config").publishConfig;
const publishDigest = require("./publish_digest").publishDigest;
const verifyReport = require("./verify_report").verifyReport;
const exportArticle = require("./export_article").exportArticle;
const mergeHeader = require("./merge_header").mergeHeader;
const publishArticle = require("./publish_article").publishArticle;
const pruneBatch = require("./prune_batch").pruneBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/schedulePublication", handler: schedulePublication },
  { path: "/publishConfig", handler: publishConfig },
  { path: "/publishDigest", handler: publishDigest },
  { path: "/verifyReport", handler: verifyReport },
  { path: "/exportArticle", handler: exportArticle },
  { path: "/mergeHeader", handler: mergeHeader },
  { path: "/publishArticle", handler: publishArticle },
  { path: "/pruneBatch", handler: pruneBatch },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
