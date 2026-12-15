// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const pauseTimesheets = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  await fetch(String(processed), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { pauseTimesheets };
