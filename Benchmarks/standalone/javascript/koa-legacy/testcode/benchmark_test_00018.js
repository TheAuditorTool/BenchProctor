// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const showSeasons = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const [data] = String(userInput).split(',');
  const fingerprint = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = showSeasons;
