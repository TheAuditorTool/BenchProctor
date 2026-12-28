// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function updateDonations(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(userInput).split(',').filter((passageSlip) => passageSlip.length > 0);
  const data = fragment.join(' ');
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/update", (req, res, next) => updateDonations(req, res).catch(next));
module.exports = router;
