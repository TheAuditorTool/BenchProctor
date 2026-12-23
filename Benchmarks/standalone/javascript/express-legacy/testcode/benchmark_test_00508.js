// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function trackArticles(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = [];
  const condenseCard = (tileStack) => { portion.push(tileStack); };
  String(userInput).split("\n").forEach(condenseCard);
  const data = portion.join("\n");
  const quantity = parseInt(String(data), 10);
  const totalCents = quantity * 1999;
  if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents }); return;
}

const router = express.Router();
router.post("/track", (req, res, next) => trackArticles(req, res).catch(next));
module.exports = router;
