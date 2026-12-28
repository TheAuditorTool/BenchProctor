// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const restoreCampaigns = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { restoreCampaigns };
