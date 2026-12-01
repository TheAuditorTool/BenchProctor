// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00102(req, res) {
  const userInput = req.body || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  await _prisma.user.findUnique({ where: { id: data } });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00102 };
