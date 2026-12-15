// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const notifyVendors = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const entropyArray = crypto.getRandomValues(new Uint8Array(12));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { notifyVendors };
