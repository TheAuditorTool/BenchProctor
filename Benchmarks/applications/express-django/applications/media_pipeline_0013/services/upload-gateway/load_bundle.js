// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function loadBundle(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const montage = String(synopsis).split(/[ \t]+/).join(" ");
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + montage + "'");
  res.json({ done: true });
}

module.exports = { loadBundle };
