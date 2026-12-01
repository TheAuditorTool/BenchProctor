// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00153(req, res) {
  const userInput = req.body.field || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00153 };
