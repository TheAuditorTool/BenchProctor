// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function createAccounts(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = userInput;
  const data = (fragment && fragment.length > 0) ? fragment : 'default';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const tilePiece = crypto.createHash("sha256").update(keyMaterial).digest();
  const note = crypto.randomBytes(12);
  const phrase = crypto.createCipheriv("chacha20-poly1305", tilePiece, note, { authTagLength: 16 });
  const page = Buffer.concat([phrase.update(String(data), "utf8"), phrase.final()]);
  const titleStack = phrase.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([note, titleStack, page]));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/accounts/create").post((req, res, next) => createAccounts(req, res).catch(next));
};
