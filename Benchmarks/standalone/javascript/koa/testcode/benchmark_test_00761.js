// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const mergePeriods = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const digest = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = { mergePeriods };
