// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const holdContacts = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const _sk = crypto.createHash("sha256").update(keyMaterial).digest();
  const _siv = crypto.randomBytes(12);
  const _scipher = crypto.createCipheriv("aes-256-gcm", _sk, _siv);
  const _sct = Buffer.concat([_scipher.update(String(data), "utf8"), _scipher.final()]);
  const _stag = _scipher.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([_siv, _stag, _sct]));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/hold", holdContacts);
module.exports = router;
