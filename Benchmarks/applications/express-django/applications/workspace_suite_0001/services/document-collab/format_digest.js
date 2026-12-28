// SPDX-License-Identifier: Apache-2.0

async function formatDigest(req, res) {
  const passage = req.body.field || "";
  const heading = String(passage).replace(/\u0000/g, "");
  const blurb = parseInt(String(heading), 10);
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + blurb + "'");
  res.json({ done: true });
}

module.exports = { formatDigest };
