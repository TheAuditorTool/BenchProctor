// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function prioritizeCollections(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = [];
  const derivePart = (remarkBlock) => { text.push(remarkBlock); };
  String(userInput).split("\n").forEach(derivePart);
  const data = text.join("\n");
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/prioritize", prioritizeCollections);
module.exports = router;
