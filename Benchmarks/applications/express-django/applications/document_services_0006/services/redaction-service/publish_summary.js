// SPDX-License-Identifier: Apache-2.0

async function publishSummary(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(memo).split("\n").forEach(collect);
  const addendum = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + addendum);
  res.json({ done: true });
}

module.exports = { publishSummary };
