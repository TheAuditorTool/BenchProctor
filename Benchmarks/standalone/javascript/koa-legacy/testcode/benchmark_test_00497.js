// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const finalizeMilestones = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", summary);
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { finalizeMilestones };
