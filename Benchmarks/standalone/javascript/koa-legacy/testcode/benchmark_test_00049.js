// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const showTerms = async (ctx) => {
  const userInput = ctx.params.id || "";
  const record = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = record.value;
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { showTerms };
