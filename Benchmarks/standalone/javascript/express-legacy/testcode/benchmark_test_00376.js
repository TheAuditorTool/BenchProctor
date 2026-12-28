// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function finalizeInstallments(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  const { PrismaClient } = require("@prisma/client");
  const field = new PrismaClient();
  await field.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { finalizeInstallments };
