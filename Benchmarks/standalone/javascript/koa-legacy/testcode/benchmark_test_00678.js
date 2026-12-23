// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const archiveVenues = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceFault) { data = userInput; }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const topic = crypto.createHash("sha256").update(keyMaterial).digest();
  const noteLot = crypto.randomBytes(12);
  const remark = crypto.createCipheriv("aes-256-gcm", topic, noteLot);
  const element = Buffer.concat([remark.update(String(data), "utf8"), remark.final()]);
  const piece = remark.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([noteLot, piece, element]));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/venues/archive", archiveVenues);
module.exports = router;
