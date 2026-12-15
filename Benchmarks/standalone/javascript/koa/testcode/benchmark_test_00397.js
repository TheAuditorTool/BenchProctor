// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const lockEvents = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + processed);
  ctx.body = { ack: true };
}

module.exports = lockEvents;
