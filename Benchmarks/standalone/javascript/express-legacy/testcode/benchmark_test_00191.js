// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function notifyBids(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(req.query.compact ?? "false");
  const entryPanel = ["true", "1", "yes", "on"].includes(String(excerpt).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", entryPanel);
  const elementTile = parseFloat(String(userInput));
  process.stderr.write("user action: " + String(elementTile) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifyBids(req, res).catch(next));
module.exports = router;
