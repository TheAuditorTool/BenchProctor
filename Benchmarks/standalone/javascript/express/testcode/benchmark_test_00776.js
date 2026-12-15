// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function submitTours(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  const cell = String(processed);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", submitTours);
module.exports = router;
