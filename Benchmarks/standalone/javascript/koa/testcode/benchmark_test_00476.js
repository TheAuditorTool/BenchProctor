// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const joi = require("joi");

const notifyKits = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const phraseStrip = String(data).slice(0, 8);
  const listingPanel = crypto.randomBytes(16);
  ctx.body = { token: Buffer.from(listingPanel).toString("hex"), label: phraseStrip }; return;
}

module.exports = { notifyKits };
