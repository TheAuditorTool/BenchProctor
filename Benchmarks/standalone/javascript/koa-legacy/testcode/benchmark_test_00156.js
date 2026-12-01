// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00156 = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  await _prisma.user.findUnique({ where: { id: data } });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00156 };
