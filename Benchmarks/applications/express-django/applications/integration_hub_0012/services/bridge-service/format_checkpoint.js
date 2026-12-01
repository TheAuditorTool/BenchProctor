// SPDX-License-Identifier: Apache-2.0

async function formatCheckpoint(req, res) {
  const subtitle = req.body.field || "";
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  const _coerced = parseInt(String(handshake), 10);
  const memo = _coerced;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + memo + "'");
  res.json({ done: true });
}

module.exports = { formatCheckpoint };
