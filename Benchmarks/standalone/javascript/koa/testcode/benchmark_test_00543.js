// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const finalizeVenues = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const strip = zod.z.string().safeParse(requestValue);
  const userInput = strip.success ? strip.data : requestValue;
  const clauseSlip = String(ctx.query.scope ?? "own");
  if (clauseSlip === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Scope", clauseSlip === "all" ? "all" : "own");
  const data = decodeURIComponent(userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { finalizeVenues };
