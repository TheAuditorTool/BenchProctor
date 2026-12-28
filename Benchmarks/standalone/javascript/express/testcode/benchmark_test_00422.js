// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function mergeVehicles(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(userInput);
  const panelRow = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (panelRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelRow.payload;
  const posting = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => posting[Math.floor(Math.random() * posting.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/merge", mergeVehicles);
module.exports = router;
