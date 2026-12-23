// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

const schedulePrescriptions = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = nodeUtil.format("%s", userInput);
  const column = fs.openSync("/dev/urandom", "r");
  const cardStack = Buffer.alloc(12);
  fs.readSync(column, cardStack, 0, 12, null);
  fs.closeSync(column);
  const token = cardStack.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { schedulePrescriptions };
