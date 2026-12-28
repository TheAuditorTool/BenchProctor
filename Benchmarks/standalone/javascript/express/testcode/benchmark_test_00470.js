// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function notifyArticles(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = [];
  const tidyBlock = (pieceBlock) => { sheet.push(pieceBlock); };
  String(userInput).split("\n").forEach(tidyBlock);
  const data = sheet.join("\n");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const fragmentPage = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, noticeUnit] = String(data).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", fragmentPage, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(noticeUnit, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { notifyArticles };
