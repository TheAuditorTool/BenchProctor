// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function compactManifest(req, res) {
  const preface = req.query.id || "";
  const handshake = nodeUtil.format("%s", preface);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = handshake;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + paragraph + "'");
  res.json({ done: true });
}

module.exports = { compactManifest };
