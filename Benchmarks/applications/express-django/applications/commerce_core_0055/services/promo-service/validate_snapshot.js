// SPDX-License-Identifier: Apache-2.0

async function validateSnapshot(req, res) {
  const transcript = req.headers.authorization || "";
  const backorder = Buffer.from(transcript, "hex").toString();
  const _coerced = parseInt(String(backorder), 10);
  const voucher = _coerced;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + voucher + "'");
  res.json({ done: true });
}

module.exports = { validateSnapshot };
