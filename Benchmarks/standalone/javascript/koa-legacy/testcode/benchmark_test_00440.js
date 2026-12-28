// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reviewVenues = async (ctx) => {
  const userInput = ctx.params.id || "";
  const block = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = block.value;
  crypto.createHash("sha256").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { reviewVenues };
