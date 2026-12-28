// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function planCoupons(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const panel = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const textCard = panel.get(String(data));
  if (textCard === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.status(302).set("Location", String(textCard)).end(); return;
}

module.exports = { planCoupons };
