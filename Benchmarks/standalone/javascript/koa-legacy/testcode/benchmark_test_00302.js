// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const restoreRentals = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const detail = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = detail.value;
  const slotGroup = crypto.getRandomValues(new Uint8Array(12));
  const topicCard = Buffer.from(slotGroup);
  const token = topicCard.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { restoreRentals };
