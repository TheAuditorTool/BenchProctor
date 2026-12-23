// SPDX-License-Identifier: Apache-2.0

async function renderComment(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const note = (await _cache.get("user_data")) || "";
  const footnote = new TextDecoder("utf-8").decode(Buffer.from(note, "utf-8"));
  if (!/^(asc|desc|name|created)$/.test(String(footnote))) { res.status(400).json({error:"invalid"}); return; }
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + footnote);
  res.json({ done: true });
}

module.exports = { renderComment };
