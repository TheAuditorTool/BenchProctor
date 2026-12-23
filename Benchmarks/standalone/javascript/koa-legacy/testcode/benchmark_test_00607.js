// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reassignBadges = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const sheet = [];
  const presentSlip = (rowLot) => { sheet.push(rowLot); };
  String(userInput).split("\n").forEach(presentSlip);
  const data = sheet.join("\n");
  crypto.createHash("sha3-256").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { reassignBadges };
