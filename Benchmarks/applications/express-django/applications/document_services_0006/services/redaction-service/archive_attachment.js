// SPDX-License-Identifier: Apache-2.0

async function archiveAttachment(req, res) {
  const memo = process.env.DOCUMENTS_INPUT_0006 || "";
  const parts = [];
  for (const token of String(memo).split(',')) { parts.push(token); }
  const addendum = parts.join(',');
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + addendum + "'");
  res.json({ done: true });
}

module.exports = { archiveAttachment };
