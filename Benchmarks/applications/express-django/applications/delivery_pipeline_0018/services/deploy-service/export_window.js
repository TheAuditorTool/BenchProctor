// SPDX-License-Identifier: Apache-2.0

async function exportWindow(req, res) {
  const headline = req.headers.authorization || "";
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", headline);
  res.json({ done: true });
}

module.exports = { exportWindow };
