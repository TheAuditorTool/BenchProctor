// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rotateBatch(req, res) {
  const snippet = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const inquiry = String(snippet).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + grievance);
  res.json({ done: true });
}

module.exports = { rotateBatch };
