// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const tallyShifts = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const title = crypto.getRandomValues(new Uint8Array(16));
  const slotLine = Buffer.from(title);
  const token = slotLine.toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { tallyShifts };
