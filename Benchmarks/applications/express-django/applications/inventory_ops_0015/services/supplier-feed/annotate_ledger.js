// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function annotateLedger(req, res) {
  const snippet = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  let backorder;
  try { backorder = JSON.parse(snippet).value || ""; }
  catch (e) { backorder = String(snippet); }
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = (globalThis._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + backorder + "'");
  res.json({ done: true });
}

module.exports = { annotateLedger };
