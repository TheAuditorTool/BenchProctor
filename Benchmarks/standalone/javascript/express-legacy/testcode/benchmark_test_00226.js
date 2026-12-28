// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function mergeInstallments(req, res) {
  const userInput = req.params.id || "";
  const phrase = [];
  phrase.push(String(userInput));
  const data = phrase.join("");
  crypto.createHash("sha256").update(data).digest("hex");
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge/:id", (req, res, next) => mergeInstallments(req, res).catch(next));
module.exports = router;
