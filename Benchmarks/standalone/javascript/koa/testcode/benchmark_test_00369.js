// SPDX-License-Identifier: Apache-2.0

const batchBids = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const memo = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { memo.push(token); } }
  const data = memo.join(',');
  const lodash = require("lodash");
  const cellCard = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...cellCard]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { batchBids };
