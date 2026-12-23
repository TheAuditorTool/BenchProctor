// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function activateAssets(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const directionParam = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(directionParam))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", directionParam);
  const partPanel = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = partPanel.value;
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

module.exports = { activateAssets };
