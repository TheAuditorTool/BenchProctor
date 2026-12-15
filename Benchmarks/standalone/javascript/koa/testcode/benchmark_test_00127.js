// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const restoreVehicles = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + userInput + "</section>"]);
}

module.exports = { restoreVehicles };
