// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function collectThreshold(req, res) {
  const note = fs.readFileSync("/tmp/data", "utf8");
  const [summary] = String(note).split(',');
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + summary + "'");
  res.json({ done: true });
}

module.exports = { collectThreshold };
