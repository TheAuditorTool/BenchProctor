// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function publishWindow(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const [remittance] = String(phrase).split(',');
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", remittance);
  res.json({ done: true });
}

module.exports = { publishWindow };
