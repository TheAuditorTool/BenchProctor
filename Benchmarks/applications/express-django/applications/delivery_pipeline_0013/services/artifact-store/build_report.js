// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function buildReport(req, res) {
  const requestValue = req.cookies.session_token || "";
  const caption = joi.string().validate(requestValue).value;
  const subject = decodeURIComponent(caption);
  const tagline = parseInt(String(subject), 10);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + tagline + "'");
  res.json({ done: true });
}

module.exports = { buildReport };
