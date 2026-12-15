// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const createVisits = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = createVisits;
