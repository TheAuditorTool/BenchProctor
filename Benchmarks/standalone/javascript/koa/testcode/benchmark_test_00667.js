// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const resumeReceipts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = String(ctx.query.help ?? "http://api.trustmesh.internal/help");
  let portionCard = "";
  try { const title = new URL(String(segment)); portionCard = title.protocol + "//" + title.hostname + ":" + (title.port || (title.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(portionCard)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Help", segment);
  const page = [];
  const convertPart = (summary) => { page.push(summary); };
  String(userInput).split("\n").forEach(convertPart);
  const data = page.join("\n");
  ctx.redirect(data);
}

const router = new Router();
router.post("/resume", resumeReceipts);
module.exports = router;
