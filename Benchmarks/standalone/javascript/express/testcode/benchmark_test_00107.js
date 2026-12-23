// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function showForecasts(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  const fingerprint = crypto.createHash("blake2b512").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/show", showForecasts);
module.exports = router;
