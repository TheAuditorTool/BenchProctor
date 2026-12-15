const express = require("express");
const session = require("express-session");

const renderPreview = require("./preview_render").renderPreview;
const formatPolicy = require("./format_policy").formatPolicy;
const fetchRecord = require("./fetch_record").fetchRecord;
const buildSnapshot = require("./build_snapshot").buildSnapshot;
const enrichProfile = require("./enrich_profile").enrichProfile;
const collectTaxonomy = require("./collect_taxonomy").collectTaxonomy;
const archiveHeader = require("./archive_header").archiveHeader;
const resolveLedger = require("./resolve_ledger").resolveLedger;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/renderPreview", handler: renderPreview },
  { path: "/formatPolicy", handler: formatPolicy },
  { path: "/fetchRecord", handler: fetchRecord },
  { path: "/buildSnapshot", handler: buildSnapshot },
  { path: "/enrichProfile", handler: enrichProfile },
  { path: "/collectTaxonomy/:id", handler: collectTaxonomy },
  { path: "/archiveHeader/:id", handler: archiveHeader },
  { path: "/resolveLedger/:id", handler: resolveLedger },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
