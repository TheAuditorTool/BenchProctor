// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

const archiveVisits = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = nodeUtil.format("%s", userInput);
  const page = crypto.getRandomValues(new Uint8Array(16));
  const noticeStack = Buffer.from(page);
  const token = noticeStack.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = archiveVisits;
