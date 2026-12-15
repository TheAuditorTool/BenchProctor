// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const extendClaims = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  crypto.createHash("blake2b512").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { extendClaims };
