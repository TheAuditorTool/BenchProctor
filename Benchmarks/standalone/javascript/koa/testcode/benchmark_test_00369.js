// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const publishTrips = async (ctx) => {
  const userInput = ctx.query.id || "";
  const quote = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(quote)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", quote);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { publishTrips };
