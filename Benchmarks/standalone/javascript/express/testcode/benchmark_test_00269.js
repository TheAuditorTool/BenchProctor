// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function closeSuppliers(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.widget ?? "account");
  const sampleLot = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const outline = sampleLot.get(String(paragraph));
  if (outline === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", outline);
  const arrangePart = (slot) => String(slot).trim();
  const data = arrangePart(userInput);
  const posting = String(data);
  if (!posting.startsWith("/") || posting.startsWith("//") || posting.includes("\\") || /[\x00-\x20]/.test(posting)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.writeHead(302, { Location: String(posting) }).end(); return;
}

module.exports = { closeSuppliers };
