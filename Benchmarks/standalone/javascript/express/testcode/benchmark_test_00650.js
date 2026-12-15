// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reassignPurchases(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  res.send("<div>" + data + "</div>");
}

const router = express.Router();
router.post("/reassign", reassignPurchases);
module.exports = router;
