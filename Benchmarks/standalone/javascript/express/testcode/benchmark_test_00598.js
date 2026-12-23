// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function trackMemberships(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(req.query.skin ?? "config.json");
  const partStrip = path.resolve("/var/app/data", cell);
  if (!partStrip.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(partStrip) ? "custom" : "standard");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

const router = express.Router();
router.post("/track", trackMemberships);
module.exports = router;
