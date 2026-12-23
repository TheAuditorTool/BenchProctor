// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function extendCategories(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const posting = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const listingColumn = posting.get(String(data));
  if (listingColumn === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.writeHead(302, { Location: String(listingColumn) }).end(); return;
}

module.exports = { extendCategories };
