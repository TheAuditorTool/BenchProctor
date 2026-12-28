// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function loadCanary(req, res) {
  const requestValue = req.body || "";
  const note = joi.string().validate(requestValue).value;
  const summary = String(note).split(/[ \t]+/).join(" ");
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  const { escapeIdentifier } = require("pg");
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + escapeIdentifier(String(summary)));
  res.json({ done: true });
}

module.exports = { loadCanary };
