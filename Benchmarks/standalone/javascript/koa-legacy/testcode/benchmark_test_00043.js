// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const lockSubscriptions = async (ctx) => {
  const userInput = ctx.query.id || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = lockSubscriptions;
