// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reconcileLedger(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const addendum = String(note).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + dossier);
  res.json({ done: true });
}

module.exports = { reconcileLedger };
