// SPDX-License-Identifier: Apache-2.0

async function auditAlert(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const heading = (await _cache.get("user_data")) || "";
  const cohort = heading != null ? heading : '';
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + cohort + "'");
  res.json({ done: true });
}

module.exports = { auditAlert };
