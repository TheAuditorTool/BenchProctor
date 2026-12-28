// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");
const Router = require("@koa/router");

const approveTasks = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(userInput);
  const slotLeaf = [];
  let fragment = 0;
  while (fragment < notice.length) { slotLeaf.push(notice.slice(fragment, fragment + 4096)); fragment += 4096; }
  const data = slotLeaf.join('');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  stream.Readable.from([String(data)]).pipe(crypto.createCipheriv("aes-256-ecb", blockKey, null)).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", "aes-256-ecb"));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/tasks/approve", approveTasks);
module.exports = router;
