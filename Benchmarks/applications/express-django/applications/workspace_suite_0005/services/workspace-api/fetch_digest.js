// SPDX-License-Identifier: Apache-2.0

async function fetchDigest(req, res) {
  const citation = req.cookies.session_token || "";
  const trim = (v) => String(v).trim();
  const snippet = trim(citation);
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.user.findUnique({ where: { id: Number(snippet) } });
  res.json({ done: true });
}

module.exports = { fetchDigest };
