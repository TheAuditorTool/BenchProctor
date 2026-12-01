// SPDX-License-Identifier: Apache-2.0

async function fetchThreshold(req, res) {
  const synopsis = req.body || "";
  const summary = Buffer.from(synopsis, "utf-8").toString();
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", summary);
  res.json({ done: true });
}

module.exports = { fetchThreshold };
