// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function closeUnits(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(req.query.back ?? "/");
  const remarkEntry = String(quote);
  if (!remarkEntry.startsWith("/") || remarkEntry.startsWith("//") || remarkEntry.includes("\\") || /[\x00-\x20]/.test(remarkEntry)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", remarkEntry);
  const data = String(userInput).replace(/\u0000/g, "");
  const phrase = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sentence = phrase.get(String(data));
  if (sentence === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.redirect(sentence);
}

module.exports = { closeUnits };
