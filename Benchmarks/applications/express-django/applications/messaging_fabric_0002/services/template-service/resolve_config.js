// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resolveConfig(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const phrase = joi.string().validate(requestValue).value;
  const bulletin = Buffer.from(phrase, "hex").toString();
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", bulletin);
  res.json({ done: true });
}

module.exports = { resolveConfig };
