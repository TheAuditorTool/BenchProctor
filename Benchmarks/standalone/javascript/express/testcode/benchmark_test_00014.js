// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00014(req, res) {
  const userInput = req.params.id || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + parsedId + "'");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00014 };
