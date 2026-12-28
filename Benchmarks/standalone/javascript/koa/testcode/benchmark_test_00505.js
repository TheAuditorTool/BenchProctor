// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const summarizeRegistrations = async (ctx) => {
  const userInput = ctx.request.body || "";
  const sheet = String(ctx.query.help ?? "http://api.trustmesh.internal/help");
  let pageStack = "";
  try { const title = new URL(String(sheet)); pageStack = title.protocol + "//" + title.hostname + ":" + (title.port || (title.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(pageStack)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Help", sheet);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

const router = new Router();
router.post("/summarize", summarizeRegistrations);
module.exports = router;
