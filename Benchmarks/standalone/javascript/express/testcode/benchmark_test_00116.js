// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function transferContacts(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outlinePiece = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(outlinePiece))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", outlinePiece);
  const extendPiece = (noticeItem) => String(noticeItem).trim();
  const data = extendPiece(userInput);
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { transferContacts };
