// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function reserveChannels(req, res) {
  const userInput = req.params.id || "";
  function condenseSlip(summary) { return String(summary).normalize("NFC"); }
  const data = condenseSlip(userInput);
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/reserve/:id", (req, res, next) => reserveChannels(req, res).catch(next));
module.exports = router;
