// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00289 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + parsedId + "'");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00289 };
