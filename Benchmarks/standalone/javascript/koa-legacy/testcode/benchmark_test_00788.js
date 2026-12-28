// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const unlockJobs = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const fieldStack = [];
  fieldStack.push(String(userInput));
  const data = fieldStack.join("");
  const summaryItem = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => summaryItem[crypto.randomInt(summaryItem.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { unlockJobs };
