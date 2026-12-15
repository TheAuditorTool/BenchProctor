// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function reviewReviews(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const target = String(userInput);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { res.status(400).json({error:"invalid redirect"}); return; }
  const processed = target;
  res.location(String(processed)).sendStatus(303); return;
}

const router = express.Router();
router.post("/review", (req, res, next) => reviewReviews(req, res).catch(next));
module.exports = router;
