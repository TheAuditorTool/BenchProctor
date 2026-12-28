// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function reconcileShipments(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const phrase = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", phrase);
  const data = userInput != null ? userInput : '';
  const phraseLine = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: field, value: snapshot } = phraseLine.validate(data);
  if (field) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", snapshot + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { reconcileShipments };
