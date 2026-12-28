// SPDX-License-Identifier: Apache-2.0

const restoreVenues = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const row = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(row);
  const userInput = row.value;
  const fieldGroup = [];
  const laySheet = (field) => { fieldGroup.push(field); };
  String(userInput).split("\n").forEach(laySheet);
  const data = fieldGroup.join("\n");
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { restoreVenues };
