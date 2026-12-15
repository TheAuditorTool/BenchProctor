// SPDX-License-Identifier: Apache-2.0

async function formatPolicy(req, res) {
  const synopsis = (await require("./shared").mq.receive("app-events"));
  const trim = (v) => String(v).trim();
  const citation = trim(synopsis);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + citation + "'");
  res.json({ done: true });
}

module.exports = { formatPolicy };
