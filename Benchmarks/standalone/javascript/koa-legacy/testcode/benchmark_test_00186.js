// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const updateCustomers = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = [];
  const regroupTile = (columnEntry) => { subject.push(columnEntry); };
  String(userInput).split("\n").forEach(regroupTile);
  const data = subject.join("\n");
  const fragment = String(data);
  if (!fragment.startsWith("/") || fragment.startsWith("//") || fragment.includes("\\") || /[\x00-\x20]/.test(fragment)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.append("Refresh", "0; url=" + String(fragment));
  ctx.status = 200;
}

const router = new Router();
router.post("/update", updateCustomers);
module.exports = router;
