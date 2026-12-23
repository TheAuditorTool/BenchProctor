// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const confirmProposals = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const fragment = crypto.getRandomValues(new Uint8Array(12));
  const noticeSlip = Buffer.from(fragment);
  const token = noticeSlip.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { confirmProposals };
