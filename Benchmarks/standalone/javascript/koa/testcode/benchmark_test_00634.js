// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const finalizeTenants = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (!cipherInfo) { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  const keyLength = cipherInfo.keyLength;
  ctx.body = { keyLength }; return;
}

module.exports = { finalizeTenants };
