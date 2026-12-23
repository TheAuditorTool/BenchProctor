// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const unlockCarriers = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const combineBlock = (sheet) => String(sheet).trim();
  const data = combineBlock(userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

const router = new Router();
router.post("/unlock", unlockCarriers);
module.exports = router;
