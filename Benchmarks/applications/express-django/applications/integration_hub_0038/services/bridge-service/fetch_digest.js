// SPDX-License-Identifier: Apache-2.0

async function fetchDigest(req, res) {
  const passage = req.cookies.session_token || "";
  const handshake = passage != null ? passage : '';
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + handshake + "'");
  res.json({ done: true });
}

module.exports = { fetchDigest };
