// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const suspendWorkorders = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const memo = String(data).slice(0, 8);
  const quoteStrip = fs.openSync("/dev/urandom", "r");
  const snapshotRow = Buffer.alloc(16);
  fs.readSync(quoteStrip, snapshotRow, 0, 16, null);
  fs.closeSync(quoteStrip);
  const token = snapshotRow.toString("hex");
  ctx.body = { token, label: memo }; return;
}

module.exports = { suspendWorkorders };
