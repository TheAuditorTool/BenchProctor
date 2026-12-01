// SPDX-License-Identifier: Apache-2.0

async function auditCheckpoint(req, res) {
  const synopsis = req.headers["user-agent"] || "";
  const citation = String(synopsis).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(citation))) { res.status(400).json({error:"invalid"}); return; }
  const preface = citation;
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + preface);
  res.json({ done: true });
}

module.exports = { auditCheckpoint };
