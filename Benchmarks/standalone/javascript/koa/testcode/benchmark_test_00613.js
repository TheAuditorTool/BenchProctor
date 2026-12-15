// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");
const Router = require("@koa/router");

const createAssets = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const encKey = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const macKey = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const blockIv = crypto.randomBytes(16);
  const sealer = crypto.createCipheriv("aes-256-cbc", encKey, blockIv);
  stream.Readable.from([String(data)]).pipe(sealer).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([blockIv, crypto.createHmac("sha256", macKey).update(Buffer.concat([blockIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/create", createAssets);
module.exports = router;
