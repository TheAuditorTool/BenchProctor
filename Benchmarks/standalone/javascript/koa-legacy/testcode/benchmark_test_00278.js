// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const unlockGrants = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const collectTile = (remark) => String(remark).trim();
  const data = collectTile(userInput);
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { unlockGrants };
