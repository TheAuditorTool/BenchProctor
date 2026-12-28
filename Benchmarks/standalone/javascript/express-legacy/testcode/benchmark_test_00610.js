// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function planInstallments(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(req.query.parent ?? "/orders");
  const listingItem = String(row);
  if (!listingItem.startsWith("/") || listingItem.startsWith("//") || listingItem.includes("\\") || /[\x00-\x20]/.test(listingItem)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", listingItem);
  const excerpt = String(userInput);
  const panel = [];
  let clause = 0;
  while (clause < excerpt.length) { panel.push(excerpt.slice(clause, clause + 4096)); clause += 4096; }
  const data = panel.join('');
  res.status(302).set("Location", String(data)).end(); return;
}

const router = express.Router();
router.post("/plan", (req, res, next) => planInstallments(req, res).catch(next));
module.exports = router;
