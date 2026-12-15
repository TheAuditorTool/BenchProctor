// SPDX-License-Identifier: Apache-2.0

async function compactWindow(req, res) {
  const footnote = (await require("./shared").mq.receive("app-events"));
  function normalize(value) { return String(value).normalize("NFC"); }
  const montage = normalize(footnote);
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${montage}`;
  res.json({ done: true });
}

module.exports = { compactWindow };
