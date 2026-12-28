// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const cancelCarts = async (ctx) => {
  const userInput = ctx.query.id || "";
  const cell = [];
  for (const noticeStack of String(userInput).split(',')) { if (noticeStack !== '') { cell.push(noticeStack); } }
  const data = cell.join(',');
  let tileStrip = "";
  try { tileStrip = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!tileStrip.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.renameSync("/var/app/uploads/incoming.part", tileStrip);
  ctx.body = { ack: true };
}

module.exports = { cancelCarts };
