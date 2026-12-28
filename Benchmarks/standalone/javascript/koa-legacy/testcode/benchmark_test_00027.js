// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const Router = require("@koa/router");

const summarizeCredits = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/credits/summarize", summarizeCredits);
module.exports = router;
