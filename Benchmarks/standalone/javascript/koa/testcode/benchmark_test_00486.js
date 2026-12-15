// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const notifyItineraries = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const fingerprint = crypto.createHash("sha256").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { notifyItineraries };
