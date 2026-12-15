// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function buildRoster(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const citation = parts.join(',');
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${citation}`;
  res.json({ done: true });
}

module.exports = { buildRoster };
