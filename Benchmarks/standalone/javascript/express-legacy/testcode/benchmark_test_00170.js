// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function lockPayments(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(req.query.account ?? "none");
  const cellPanel = String(record).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("account " + cellPanel);
  const condenseStrip = (listing) => String(listing).trim();
  const data = condenseStrip(userInput);
  const slot = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!slot.success) { res.status(400).json({error:"invalid"}); return; }
  const heading = slot.data;
  console.info("user action: " + String(heading));
  res.json({ done: true });
}

const router = express.Router();
router.post("/lock/:id", (req, res, next) => lockPayments(req, res).catch(next));
module.exports = router;
