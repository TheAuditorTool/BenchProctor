// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function summarizeProfile(req, res) {
  const transcript = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const voucher = String(transcript).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(voucher)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + backorder + "'");
  res.json({ done: true });
}

module.exports = { summarizeProfile };
