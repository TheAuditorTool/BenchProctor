// SPDX-License-Identifier: Apache-2.0

async function reconcileProfile(req, res) {
  const passage = req.headers.authorization || "";
  const persona = Buffer.from(passage, "hex").toString();
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.user.findUnique({ where: { id: Number(persona) } });
  res.json({ done: true });
}

module.exports = { reconcileProfile };
