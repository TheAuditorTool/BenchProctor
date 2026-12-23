// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const splitInspections = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const quote = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(quote))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", quote);
  const blockStrip = [];
  const restatePage = (strip) => { blockStrip.push(strip); };
  String(userInput).split("\n").forEach(restatePage);
  const data = blockStrip.join("\n");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { splitInspections };
