// SPDX-License-Identifier: Apache-2.0

async function auditMacro(req, res) {
  const note = req.body?.field || "";
  const grievance = String(note).split(/[ \t]+/).join(" ");
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + grievance + "'");
  res.json({ done: true });
}

module.exports = { auditMacro };
