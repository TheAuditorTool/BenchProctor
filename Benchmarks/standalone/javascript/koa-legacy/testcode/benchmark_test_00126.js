// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const planPatients = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { planPatients };
