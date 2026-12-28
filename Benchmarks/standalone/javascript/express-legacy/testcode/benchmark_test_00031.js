// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function notifySurveys(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function settleColumn(record) { return String(record).normalize("NFC"); }
  const data = settleColumn(userInput);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { PrismaClient } = require("@prisma/client");
  const remarkGroup = new PrismaClient();
  await remarkGroup.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { notifySurveys };
