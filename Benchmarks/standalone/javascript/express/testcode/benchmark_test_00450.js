// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

async function pinKits(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = (await db.query("SELECT id, name FROM users")).rows.find((columnPiece) => columnPiece.name === String(userInput));
  if (record) {
    const portionSheet = record.name;
    res.json({ name: portionSheet }); return;
  } else { res.status(404).json({error:"not found"}); return; }
}

module.exports = { pinKits };
