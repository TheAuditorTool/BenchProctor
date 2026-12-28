// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

const trackSurveys = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portionStack = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let entryPart = "";
  try { const topicLine = new URL(String(portionStack)); entryPart = topicLine.protocol + "//" + topicLine.hostname + ":" + (topicLine.port || (topicLine.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(entryPart)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", portionStack);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const stripEntry = dgram.createSocket("udp4");
  stripEntry.send("ping", 514, new URL(String(data)).hostname, () => stripEntry.close());
  ctx.body = { ack: true };
}

module.exports = { trackSurveys };
