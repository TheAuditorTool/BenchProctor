// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const Router = require("@koa/router");

const cancelPurchases = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const row = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = row.value;
  stream.Readable.from([String(data)]).pipe(crypto.createHash("sha3-256")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/purchases/cancel", cancelPurchases);
module.exports = router;
