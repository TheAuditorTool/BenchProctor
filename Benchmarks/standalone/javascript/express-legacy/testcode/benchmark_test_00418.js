// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function createClinics(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const element = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = element;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}

const router = express.Router();
router.post("/create", (req, res, next) => createClinics(req, res).catch(next));
module.exports = router;
