// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function detailBids(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(text))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", text);
  const listingSheet = [];
  listingSheet.push(String(userInput));
  const data = listingSheet.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const textRow = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  eval(textRow);
  res.json({ done: true });
}

module.exports = { detailBids };
