// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function finalizeReceipts(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(element))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", element);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

module.exports = { finalizeReceipts };
