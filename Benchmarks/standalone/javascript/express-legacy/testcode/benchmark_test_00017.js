// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function confirmBids(req, res) {
  const userInput = req.body || "";
  const chunk = String(req.query.channel ?? "web");
  const subjectPanel = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: passage, value: recordExtent } = subjectPanel.validate(chunk);
  if (passage) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", recordExtent);
  const condenseField = (sheetBatch) => String(sheetBatch).trim();
  const data = condenseField(userInput);
  const fieldUnit = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.set("announcement", String(fieldUnit));
  res.json({ done: true });
}

const router = express.Router();
router.post("/confirm", (req, res, next) => confirmBids(req, res).catch(next));
module.exports = router;
