// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function validateSummary(req, res) {
  const requestValue = req.cookies.session_token || "";
  const citation = joi.string().validate(requestValue).value;
  const dunning = decodeURIComponent(citation);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  const orderColumn = '"' + String(dunning).replace(/"/g, '""') + '"';
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
  res.json({ done: true });
}

module.exports = { validateSummary };
