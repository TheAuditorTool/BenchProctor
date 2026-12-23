// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function reserveBenefits(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = String(req.query.widget ?? "account");
  const listingStrip = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const detail = listingStrip.get(String(phrase));
  if (detail === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", detail);
  const data = Buffer.from(userInput, "base64").toString();
  res.writeHead(302, { Location: String(data) }).end(); return;
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveBenefits(req, res).catch(next));
module.exports = router;
