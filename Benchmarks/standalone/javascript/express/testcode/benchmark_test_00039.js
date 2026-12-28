// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

async function mergeInvoices(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = (await db.query("SELECT id, name FROM users")).rows.find((columnPiece) => columnPiece.name === String(userInput));
  const section = phrase.name;
  res.json({ name: section }); return;
}

module.exports = mergeInvoices;
