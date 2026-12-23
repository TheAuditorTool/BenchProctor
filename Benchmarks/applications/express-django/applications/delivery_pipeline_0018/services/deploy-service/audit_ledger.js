// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function auditLedger(req, res) {
  const requestValue = req.cookies.session_token || "";
  const headline = joi.string().validate(requestValue).value;
  const tagline = decodeURIComponent(headline);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + tagline + "'");
  res.json({ done: true });
}

module.exports = { auditLedger };
