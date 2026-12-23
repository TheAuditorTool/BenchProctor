// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const updateDiscounts = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((topicPiece) => topicPiece.length > 0)[0] ?? "";
  const extent = crypto.getRandomValues(new Uint8Array(16));
  const tile = Buffer.from(extent);
  const token = tile.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { updateDiscounts };
