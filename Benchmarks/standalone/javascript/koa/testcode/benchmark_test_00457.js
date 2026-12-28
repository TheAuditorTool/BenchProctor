// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const batchProposals = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = batchProposals;
