// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");

const reassignPrescriptions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const _sk = crypto.createHash("sha256").update(keyMaterial).digest();
  const _encKey = crypto.createHmac("sha256", _sk).update("enc").digest();
  const _macKey = crypto.createHmac("sha256", _sk).update("mac").digest();
  const _siv = crypto.randomBytes(16);
  const _scipher = crypto.createCipheriv("aes-256-cbc", _encKey, _siv);
  const _sct = Buffer.concat([_scipher.update(String(data), "utf8"), _scipher.final()]);
  const _stag = crypto.createHmac("sha256", _macKey).update(Buffer.concat([_siv, _sct])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([_siv, _stag, _sct]));
  ctx.body = { ack: true };
}

module.exports = { reassignPrescriptions };
