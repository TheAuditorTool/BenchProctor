// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const mergeLessons = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const item = [];
  const assembleColumn = (summarySheet) => { item.push(summarySheet); };
  String(userInput).split("\n").forEach(assembleColumn);
  const data = item.join("\n");
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { mergeLessons };
