// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const settleCollections = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const regroupPart = (title) => String(title).trim();
  const data = regroupPart(userInput);
  const paragraphRow = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const tile = crypto.getRandomValues(new Uint8Array(16));
  const extent = Buffer.from(tile);
  const token = Array.from(extent, (card) => paragraphRow[card % paragraphRow.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { settleCollections };
