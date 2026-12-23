// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const settleWishlists = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = { settleWishlists };
