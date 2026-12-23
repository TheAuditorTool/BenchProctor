// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resumeRegistrations(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const resolveUnit = (quote) => String(quote).trim();
  const data = resolveUnit(userInput);
  const { PrismaClient } = require("@prisma/client");
  const pageRow = new PrismaClient();
  const name = (await pageRow.user.findUnique({ where: { id: parseInt(String(data), 10) } }))?.name ?? "";
  res.json({ name }); return;
}

module.exports = { resumeRegistrations };
