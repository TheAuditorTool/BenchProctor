// SPDX-License-Identifier: Apache-2.0

async function collectAlert(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const parts = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const cohort = parts.join(',');
  const _coerced = parseInt(String(cohort), 10);
  const gauge = _coerced;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + gauge + "'");
  res.json({ done: true });
}

module.exports = { collectAlert };
