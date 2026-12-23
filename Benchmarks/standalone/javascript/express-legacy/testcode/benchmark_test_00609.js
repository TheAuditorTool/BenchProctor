// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pinEnrollments(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function reshapeItem(sheet) { return String(sheet).normalize("NFC"); }
  const data = reshapeItem(userInput);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { PrismaClient } = require("@prisma/client");
  const topicExtent = new PrismaClient();
  await topicExtent.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + data + "'");
  res.json({ done: true });
}

module.exports = { pinEnrollments };
