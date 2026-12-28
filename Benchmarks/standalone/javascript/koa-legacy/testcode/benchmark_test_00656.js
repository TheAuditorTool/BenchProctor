// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const Router = require("@koa/router");

const mergeSegments = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const block = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = block.value;
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/segments/merge", mergeSegments);
module.exports = router;
