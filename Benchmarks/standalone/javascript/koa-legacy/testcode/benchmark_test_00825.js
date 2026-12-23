// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const approveAssets = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = [String(userInput), ""].filter((passage) => passage.length > 0)[0] ?? "";
  const excerptField = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => excerptField[crypto.randomInt(excerptField.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { approveAssets };
