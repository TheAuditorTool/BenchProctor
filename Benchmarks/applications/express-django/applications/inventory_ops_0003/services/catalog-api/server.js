const express = require("express");
const session = require("express-session");
const multer = require("multer");

const lookupSku = require("./sku_lookup").lookupSku;
const rotateWindow = require("./rotate_window").rotateWindow;
const auditHeader = require("./audit_header").auditHeader;
const buildBatch = require("./build_batch").buildBatch;
const loadIndex = require("./load_index").loadIndex;
const publishReservation = require("./publish_reservation").publishReservation;
const auditPolicy = require("./audit_policy").auditPolicy;
const fetchCheckpoint = require("./fetch_checkpoint").fetchCheckpoint;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/lookupSku", lookupSku);
app.post("/rotateWindow", rotateWindow);
app.post("/auditHeader", auditHeader);
app.post("/buildBatch", buildBatch);
app.post("/loadIndex", loadIndex);
app.post("/publishReservation", publishReservation);
app.post("/auditPolicy", auditPolicy);
app.post("/fetchCheckpoint", fetchCheckpoint);

app.listen(3000, "0.0.0.0");
