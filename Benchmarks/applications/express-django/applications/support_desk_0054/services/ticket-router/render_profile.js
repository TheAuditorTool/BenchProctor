// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function renderProfile(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  const inquiry = footnote != null ? footnote : '';
  const { PrismaClient } = require("@prisma/client");
  const _prisma = (globalThis._prisma ??= new PrismaClient());
  await _prisma.user.findUnique({ where: { id: Number(inquiry) } });
  res.json({ done: true });
}

module.exports = { renderProfile };
