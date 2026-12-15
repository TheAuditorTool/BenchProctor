// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function ratePledges(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  const name = (await _prisma.user.findUnique({ where: { id: parseInt(String(data), 10) } }))?.name ?? "";
  res.json({ name }); return;
}

module.exports = { ratePledges };
