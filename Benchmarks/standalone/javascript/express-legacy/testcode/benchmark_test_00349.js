// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function reserveRefunds(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(paragraph))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", paragraph);
  const cellLeaf = userInput;
  const data = (cellLeaf && cellLeaf.length > 0) ? cellLeaf : 'default';
  const noteBatch = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(noteBatch));
  res.json({ done: true });
}

module.exports = { reserveRefunds };
