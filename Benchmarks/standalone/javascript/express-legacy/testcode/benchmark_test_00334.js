// SPDX-License-Identifier: Apache-2.0

async function closeLessons(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const piece = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(piece))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", piece);
  const quotePart = userInput;
  const data = (quotePart && quotePart.length > 0) ? quotePart : 'default';
  const { PrismaClient } = require("@prisma/client");
  const sheet = new PrismaClient();
  await sheet.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { closeLessons };
