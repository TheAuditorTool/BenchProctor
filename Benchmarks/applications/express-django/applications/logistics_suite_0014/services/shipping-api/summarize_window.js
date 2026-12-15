// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function summarizeWindow(req, res) {
  const transcript = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const trim = (v) => String(v).trim();
  const parcel = trim(transcript);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${parcel}`;
  res.json({ done: true });
}

module.exports = { summarizeWindow };
