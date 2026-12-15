// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const reviewVisits = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = reviewVisits;
