// SPDX-License-Identifier: Apache-2.0

const rateWishlists = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const part = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = part.value;
  const headingLot = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.app.context.announcement = String(headingLot);
  ctx.body = { ack: true };
}

module.exports = rateWishlists;
