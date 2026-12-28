// SPDX-License-Identifier: Apache-2.0

async function annotateManifest(req, res) {
  const heading = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(heading).split("\n").forEach(collect);
  const cohort = lines.join("\n");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + cohort + "'");
  res.json({ done: true });
}

module.exports = { annotateManifest };
