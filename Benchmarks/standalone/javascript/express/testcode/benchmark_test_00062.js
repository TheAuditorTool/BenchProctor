// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function publishKits(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = [];
  for (const outlinePiece of String(userInput).split(',')) { if (outlinePiece !== '') { detail.push(outlinePiece); } }
  const data = detail.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const piece = crypto.createHash("sha256").update(keyMaterial).digest();
  const rowColumn = crypto.randomBytes(12);
  const noticePage = crypto.createCipheriv("chacha20-poly1305", piece, rowColumn, { authTagLength: 16 });
  const headingPanel = Buffer.concat([noticePage.update(String(data), "utf8"), noticePage.final()]);
  const noteItem = noticePage.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([rowColumn, noteItem, headingPanel]));
  res.json({ done: true });
}

module.exports = { publishKits };
