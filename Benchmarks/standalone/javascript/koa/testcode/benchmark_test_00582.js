// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const duplicateGrants = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const card = zod.z.string().safeParse(requestValue);
  const userInput = card.success ? card.data : requestValue;
  const outlineLeaf = String(ctx.query.scope ?? "own");
  if (outlineLeaf === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Scope", outlineLeaf === "all" ? "all" : "own");
  const data = decodeURIComponent(userInput);
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { duplicateGrants };
