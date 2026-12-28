// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const mergeFulfillments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const cardStack = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = cardStack.value;
  const pieceStack = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(pieceStack) + "\n");
  ctx.body = { ack: true };
}

module.exports = { mergeFulfillments };
