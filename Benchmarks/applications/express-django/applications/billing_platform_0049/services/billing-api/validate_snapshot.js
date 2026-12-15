// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function validateSnapshot(req, res) {
  const requestValue = req.cookies.session_token || "";
  const citation = joi.string().validate(requestValue).value;
  const dunning = decodeURIComponent(citation);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + dunning + "'");
  res.json({ done: true });
}

module.exports = { validateSnapshot };
