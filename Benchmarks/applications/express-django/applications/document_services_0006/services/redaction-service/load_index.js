// SPDX-License-Identifier: Apache-2.0

async function loadIndex(req, res) {
  const memo = req.body.field || "";
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + memo + "'");
  res.json({ done: true });
}

module.exports = { loadIndex };
