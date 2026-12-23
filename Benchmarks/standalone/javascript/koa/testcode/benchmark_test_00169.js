// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const summarizeContracts = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const panel = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(panel))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", panel);
  const summaryPart = [];
  const composePiece = (snapshot) => { summaryPart.push(snapshot); };
  String(userInput).split("\n").forEach(composePiece);
  const data = summaryPart.join("\n");
  const remark = path.resolve("/var/app/data", data);
  if (!remark.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.renameSync("/var/app/uploads/incoming.part", remark);
  ctx.body = { ack: true };
}

module.exports = { summarizeContracts };
