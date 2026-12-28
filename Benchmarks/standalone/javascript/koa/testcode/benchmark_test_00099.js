// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const extendForecasts = async (ctx) => {
  const userInput = ctx.query.id || "";
  const cell = [];
  for (const extentPanel of String(userInput).split(',')) { if (extentPanel !== '') { cell.push(extentPanel); } }
  const data = cell.join(',');
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { extendForecasts };
