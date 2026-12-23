// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function scheduleCarts(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(req.query.previous ?? "/account");
  const detailEntry = String(outline);
  if (!detailEntry.startsWith("/") || detailEntry.startsWith("//") || detailEntry.includes("\\") || /[\x00-\x20]/.test(detailEntry)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Previous", detailEntry);
  const strip = String(userInput);
  let data;
  switch (strip.startsWith('{') ? 'json' : 'text') {
    case 'json': data = strip.normalize('NFC'); break;
    default: data = strip; break;
  }
  const paragraph = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const listing = paragraph.get(String(data));
  if (listing === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.status(302).set("Location", String(listing)).end(); return;
}

const router = express.Router();
router.post("/schedule", scheduleCarts);
module.exports = router;
