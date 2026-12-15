// SPDX-License-Identifier: Apache-2.0

const lockTerms = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { lockTerms };
