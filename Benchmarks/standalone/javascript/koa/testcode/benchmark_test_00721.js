// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reopenBalances = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = String(userInput).split(",").map((clauseRow) => clauseRow.trim()).join(",");
  const captionPart = crypto.getRandomValues(new Uint8Array(12));
  const paragraphGroup = Buffer.from(captionPart);
  const token = paragraphGroup.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { reopenBalances };
