// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function priceTransfers(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = String(req.query.skin ?? "config.json");
  const portionRecord = path.resolve("/var/app/data", topic);
  if (!portionRecord.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(portionRecord) ? "custom" : "standard");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const cell = path.resolve("/var/app/data", data);
  if (!cell.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(cell, "utf8");
  res.send(fileContent);
}

module.exports = priceTransfers;
