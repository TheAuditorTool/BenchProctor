// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function suspendLots(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const draftEntry = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(draftEntry))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", draftEntry);
  const data = `${userInput}`;
  const subjectSheet = parseFloat(String(data));
  vm.runInThisContext(String(subjectSheet));
  res.json({ done: true });
}

module.exports = { suspendLots };
