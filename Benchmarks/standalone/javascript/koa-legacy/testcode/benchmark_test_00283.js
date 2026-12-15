// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");
const { escapeHtml } = require("./shared");

const reopenCarts = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + escapeHtml(data) + "</section>"]);
}

module.exports = { reopenCarts };
