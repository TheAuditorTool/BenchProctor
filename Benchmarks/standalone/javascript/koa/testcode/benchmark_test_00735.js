// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const submitProducts = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const fieldCard = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { fieldCard.push(token); } }
  const data = fieldCard.join(',');
  const token = crypto.randomBytes(12).toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { submitProducts };
