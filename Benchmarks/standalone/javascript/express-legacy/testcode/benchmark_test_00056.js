// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function activateItineraries(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(extent))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", extent);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const clausePanel = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: fragmentEntry, value: listingStrip } = clausePanel.validate(data);
  if (fragmentEntry) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", listingStrip + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { activateItineraries };
