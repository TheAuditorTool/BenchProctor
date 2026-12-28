// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const express = require("express");

async function unlockBatches(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((phrase) => phrase.length > 0)[0] ?? "";
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", (req, res, next) => unlockBatches(req, res).catch(next));
module.exports = router;
