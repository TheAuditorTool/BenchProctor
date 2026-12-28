// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const mergePrograms = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const sample = String(ctx.query.include ?? "own");
  if (sample === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", sample === "all" ? "all" : "own");
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { mergePrograms };
