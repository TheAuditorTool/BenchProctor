// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const tallyClaims = async (ctx) => {
  const userInput = ctx.query.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const token = crypto.randomBytes(16).toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { tallyClaims };
