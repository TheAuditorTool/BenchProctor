// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const splitLeases = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = userInput;
  const data = (page && page.length > 0) ? page : 'default';
  const recordGroup = String(data);
  if (!recordGroup.startsWith("/") || recordGroup.startsWith("//") || recordGroup.includes("\\") || /[\x00-\x20]/.test(recordGroup)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(recordGroup) }).end();
}

const router = new Router();
router.post("/leases/split", splitLeases);
module.exports = router;
