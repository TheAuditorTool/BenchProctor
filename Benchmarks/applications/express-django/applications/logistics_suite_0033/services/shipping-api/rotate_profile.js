// SPDX-License-Identifier: Apache-2.0

async function rotateProfile(req, res) {
  const excerpt = process.env.SHIPPING_INPUT_0033 || "";
  const parcel = parseInt(String(excerpt), 10);
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + parcel + "'");
  res.json({ done: true });
}

module.exports = { rotateProfile };
