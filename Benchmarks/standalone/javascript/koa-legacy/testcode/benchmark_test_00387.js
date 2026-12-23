// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");
const Router = require("@koa/router");

const schedulePrograms = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (e) { data = String(userInput); }
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/programs/schedule", schedulePrograms);
module.exports = router;
