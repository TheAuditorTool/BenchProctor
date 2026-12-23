// SPDX-License-Identifier: Apache-2.0

async function resolveThreshold(req, res) {
  const note = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  let dossier;
  try { dossier = JSON.parse(note).value || ""; }
  catch (e) { dossier = String(note); }
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${dossier}`;
  res.json({ done: true });
}

module.exports = { resolveThreshold };
