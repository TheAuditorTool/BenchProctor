// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const detailPartners = async (ctx) => {
  const userInput = ctx.query.id || "";
  const quote = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(quote)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", quote);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const noticeLot = path.resolve("/var/app/data", data);
  if (!noticeLot.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.body = fs.createReadStream(noticeLot);
}

module.exports = detailPartners;
