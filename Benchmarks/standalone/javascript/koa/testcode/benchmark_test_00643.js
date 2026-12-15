// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const createTours = async (ctx) => {
  const userInput = ctx.params.id || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { createTours };
