const express = require("express");
const session = require("express-session");
const multer = require("multer");

const createTicket = require("./ticket_create").createTicket;
const exportMacro = require("./export_macro").exportMacro;
const exportConfig = require("./export_config").exportConfig;
const summarizeMacro = require("./summarize_macro").summarizeMacro;
const verifyMacro = require("./verify_macro").verifyMacro;
const enrichBatch = require("./enrich_batch").enrichBatch;
const formatRecord = require("./format_record").formatRecord;
const pruneConfig = require("./prune_config").pruneConfig;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/createTicket", handler: route(createTicket) },
  { path: "/exportMacro", handler: route(exportMacro) },
  { path: "/exportConfig/:id", handler: route(exportConfig) },
  { path: "/summarizeMacro", handler: route(summarizeMacro) },
  { path: "/verifyMacro", handler: route(verifyMacro) },
  { path: "/enrichBatch", handler: route(enrichBatch) },
  { path: "/formatRecord", handler: route(formatRecord) },
  { path: "/pruneConfig", handler: route(pruneConfig) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
