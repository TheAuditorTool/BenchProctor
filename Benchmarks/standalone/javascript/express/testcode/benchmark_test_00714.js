// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const express = require("express");

async function priceSurveys(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = String(userInput).split(',').filter((passageGroup) => passageGroup.length > 0);
  const data = sample.join(' ');
  const posting = String(data).slice(0, 8);
  const block = crypto.randomBytes(16);
  res.json({ token: Buffer.from(block).toString("hex"), label: posting }); return;
}

const router = express.Router();
router.post("/price", priceSurveys);
module.exports = router;
