// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");

const tallyInstallments = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  stream.Readable.from([String(userInput)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  ctx.body = { ack: true };
}

module.exports = { tallyInstallments };
