// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");
const express = require("express");

async function reassignRatings(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const field = String(req.query.channel ?? "web");
  const headingBatch = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: phrase, value: strip } = headingBatch.validate(field);
  if (phrase) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", strip);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/reassign", reassignRatings);
module.exports = router;
