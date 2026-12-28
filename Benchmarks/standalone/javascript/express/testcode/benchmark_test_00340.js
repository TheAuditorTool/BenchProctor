// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function approveCollections(req, res) {
  const userInput = req.body || "";
  const record = String(req.query.scale ?? "1.5");
  const sheetStrip = parseFloat(String(record));
  res.set("X-Scale", String(sheetStrip));
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (transferException) { data = String(userInput); }
  eval(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/approve", approveCollections);
module.exports = router;
