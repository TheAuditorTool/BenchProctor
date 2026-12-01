// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reconcileConnector(req, res) {
  const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const handshake = String(subtitle).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const notice = handshake;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + notice + "'");
  res.json({ done: true });
}

module.exports = { reconcileConnector };
