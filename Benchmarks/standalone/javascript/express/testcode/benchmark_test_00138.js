// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reconcileEstimates(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = topic;
  const fieldItem = new URLSearchParams(String(data)).get("token");
  if (fieldItem !== null) {
    const token = fieldItem.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
  res.json({ done: true });
}

const router = express.Router();
router.post("/reconcile", reconcileEstimates);
module.exports = router;
