// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function splitProposals(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(piece))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", piece);
  const captionTile = String(userInput);
  const notice = Object.freeze({ payload: captionTile, size: Buffer.byteLength(captionTile) });
  if (notice.size > 1048576) { throw new RangeError("payload too large"); }
  const data = notice.payload;
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { splitProposals };
