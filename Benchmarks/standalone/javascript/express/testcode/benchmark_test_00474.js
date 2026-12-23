// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rateUnits(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(req.query.widget ?? "account");
  const elementLine = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const outline = elementLine.get(String(strip));
  if (outline === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", outline);
  const deliverSlip = (slot) => String(slot).trim();
  const data = deliverSlip(userInput);
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = { rateUnits };
