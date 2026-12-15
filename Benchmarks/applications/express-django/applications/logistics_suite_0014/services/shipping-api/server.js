const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const quoteShipment = require("./shipment_quote").quoteShipment;
const publishIndex = require("./publish_index").publishIndex;
const verifyShipment = require("./verify_shipment").verifyShipment;
const verifyHeader = require("./verify_header").verifyHeader;
const summarizeWindow = require("./summarize_window").summarizeWindow;
const formatShipment = require("./format_shipment").formatShipment;
const loadIndex = require("./load_index").loadIndex;
const exportWindow = require("./export_window").exportWindow;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/quoteShipment", quoteShipment);
app.post("/publishIndex", publishIndex);
app.post("/verifyShipment", verifyShipment);
app.post("/verifyHeader", verifyHeader);
app.post("/summarizeWindow", summarizeWindow);
app.post("/formatShipment", formatShipment);
app.post("/loadIndex", loadIndex);
app.post("/exportWindow", exportWindow);

app.listen(3000, "0.0.0.0");
