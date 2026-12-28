// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function suspendAddresses(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = String(req.query.tab ?? "orders");
  const postingLine = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const paragraph = postingLine.get(String(row));
  if (paragraph === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", paragraph);
  res.writeHead(302, { Location: String(userInput) }).end(); return;
}

module.exports = { suspendAddresses };
