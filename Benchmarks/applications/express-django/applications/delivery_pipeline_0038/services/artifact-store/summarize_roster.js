// SPDX-License-Identifier: Apache-2.0

async function summarizeRoster(req, res) {
  const heading = process.env.DELIVERY_INPUT_0038 || "";
  const [transcript] = String(heading).split(',');
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + transcript + "'");
  res.json({ done: true });
}

module.exports = { summarizeRoster };
