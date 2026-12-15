// SPDX-License-Identifier: Apache-2.0

async function auditDigest(req, res) {
  const transcript = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const voucher = String(transcript).split(/[ \t]+/).join(" ");
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + voucher + "'");
  res.json({ done: true });
}

module.exports = { auditDigest };
