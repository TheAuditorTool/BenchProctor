// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00322 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00322 };
