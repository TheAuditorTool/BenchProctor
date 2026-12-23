// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const extendPackages = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const memo = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const partEntry = memo.get(String(data));
  if (partEntry === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.head(String(partEntry), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/packages/extend/:id", extendPackages);
module.exports = router;
