// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resumeInspections(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const settleItem = (memo) => String(memo).trim();
  const data = settleItem(userInput);
  const { PrismaClient } = require("@prisma/client");
  const partPanel = new PrismaClient();
  const name = (await partPanel.user.findUnique({ where: { id: parseInt(String(data), 10) } })).name;
  res.json({ name }); return;
}

module.exports = { resumeInspections };
