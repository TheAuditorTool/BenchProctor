// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");

async function listRewards(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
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
  res.json({ done: true });
}

module.exports = listRewards;
