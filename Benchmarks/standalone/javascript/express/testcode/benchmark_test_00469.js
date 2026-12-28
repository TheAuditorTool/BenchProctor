// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function transferRentals(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(part))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", part);
  const data = `${userInput}`;
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

module.exports = { transferRentals };
