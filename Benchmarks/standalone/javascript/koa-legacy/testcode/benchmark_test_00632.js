// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const detailDrivers = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const token = crypto.randomBytes(16).toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { detailDrivers };
